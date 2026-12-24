import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "hannuit",
    title: "Bouwdroger huren Hannuit, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hannuit? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hannuit",
    kicker: "Provincie Luik · het marktstadje van Waals Haspengouw",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Hannuit, in het Frans **Hannut**, is het marktstadje van **Waals Haspengouw**. Rond het centrum liggen landbouwdorpen op een open **leemplateau**, zoals **Thisnes, Crehen, Merdorp, Avin en Lens-Saint-Remy**. Vanuit Aartselaar rijden we er **ongeveer een uur** over.",
      "De streek kent veel **grote vierkantshoeves** met een binnenkoer, tussen akkers met bieten en graan. Rond het centrum en aan de rand van de dorpen verschenen de voorbije decennia nieuwe verkavelingen. Op onze werven hier gaat het dus vaak om **een hoeve die verbouwd wordt** of om **een nieuwbouwwoning** die droog moet voor de afwerking.",
    ],
    bouw: {
      kop: "Hoeves die een woning worden, verkavelingen op leem",
      alineas: [
        "Veel eigenaars bouwen **een vierkantshoeve om** tot woning of tot meerdere wooneenheden. Oude stallen en schuren hebben **dikke muren zonder vochtkering** en een groot volume onder het dak. Met een nieuwe chape en pleisterwerk erbij komt er veel water in die ruimte. Eén droger volstaat dan zelden, en daarom bekijken we het volume per ruimte.",
        "Op **leemgrond** zakt regenwater traag weg. Een bouwput blijft na een natte periode lang drassig, en in een kelder in aanbouw blijft water staan. Pomp dat water eerst weg. Daarna moeten **vloerplaat en wanden** hun vocht kwijt voor u verder kunt afwerken.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde stal of schuur** met een hoge nok: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning in een van de dorpen: 70 liter per dag, geschikt voor een gelijkvloers met **verse chape en pleisterwerk**." },
      { key: "radiaal2250", waarom: "**Voor een kelder in aanbouw** die nat bleef: deze radiaalventilator blaast lucht laag over de vloerplaat en tot in de hoeken." },
      { key: "teddh30", waarom: "Een hoeve in renovatie is zelden verwarmd. Deze kachel van 30 kW op krachtstroom brengt een **koude ruimte met dikke muren** boven 15 °C, zodat de droger beter werkt." },
    ],
    levering: {
      kop: "Leveren in Hannuit: over de E40 en het plateau",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer een uur** via de E40 en de gewestwegen van het plateau. U kiest een **leverdatum** bij de reservatie, en in Wallonië leveren we op afspraak. Vermeld bij een hoeve **langs welke poort** de bestelwagen de koer op kan. De technieker zet de toestellen per ruimte op en doet een eerste vochtmeting.",
    },
    afhalen: {
      kop: "Zelf afhalen: twee uur rijden voor één toestel",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ongeveer een uur** van Hannuit, dus heen en terug bent u een halve voormiddag kwijt. Voor een hoeve of een volledige woning laat u beter leveren: **levering en plaatsing zitten in de pakketprijs**, en u hoeft geen zware toestellen te tillen.",
    },
    buren: ["lijsem", "wasseiges", "braives", "geer"],
    faq: [
      {
        q: "Hoeveel drogers zet ik in een verbouwde schuur?",
        a: "Dat hangt af van het volume tot onder de nok, niet van de vloeroppervlakte. Een schuur met een open dak bevat veel meer lucht dan een woonkamer met dezelfde vloer. Vaak volstaat een grote droger met een ventilator, op voorwaarde dat u de ruimte zo goed mogelijk afsluit.",
      },
      {
        q: "Waarom blijft mijn bouwput op leem zo lang nat?",
        a: "Leem laat water veel trager door dan zand. Na een natte periode blijft het water in en rond de bouwput staan in plaats van weg te zakken. Pomp eerst het staande water weg. Daarna haalt een droger het vocht uit de betonplaat en de wanden.",
      },
      {
        q: "Kan ik een droger laten plaatsen in een hoeve zonder verwarming?",
        a: "Ja, maar reken dan op een kachel erbij. Onder 15 °C werkt een condensdroger traag, en een oude hoeve met dikke muren blijft in het voor- en najaar koud. De kachel brengt de ruimte eerst op temperatuur, daarna droogt ze vlotter.",
      },
      {
        q: "Leveren jullie ook in de dorpen rond Hannuit, zoals Merdorp of Avernas-le-Bauduin?",
        a: "Ja, we leveren in alle deelgemeenten, ook in de dorpen richting Wasseiges en Landen. Ligt uw werf op een afgelegen hoeve, beschrijf dan bij de reservatie hoe de toegang is en waar de bestelwagen kan uitladen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lijsem",
    title: "Bouwdroger huren Lijsem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lijsem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lijsem",
    kicker: "Provincie Luik · een dorp op de taalgrens",
    rit: { afstand: "circa 85 km", tijd: "ruim vijftig minuten" },
    intro: [
      "Lijsem, in het Frans **Lincent**, is een kleine gemeente in Waals Haspengouw. Naast het dorp zelf horen **Pellaines en Racour** erbij. De gemeente grenst aan **Landen** in Vlaams-Brabant, en vanuit Aartselaar bent u er in **ruim vijftig minuten**.",
      "Het landschap bestaat uit **glooiende leemakkers**, bieten- en graanvelden en dorpen rond een kerk, met hier en daar een **gesloten hoeve**. Er komt weinig nieuwbouw bij. De meeste werven zijn **renovaties van een bestaande dorpswoning**.",
    ],
    bouw: {
      kop: "Dorpswoningen in baksteen en een plateau zonder beschutting",
      alineas: [
        "Veel oudere woningen in Lijsem en Racour zijn **gebouwd in baksteen**, vaak met een kelder onder het voorhuis en een vloer op volle grond achteraan. Bij een renovatie gaat die oude vloer eruit en komen er **isolatie en een nieuwe chape** in. Die chape moet droog zijn voor er parket of tegels op komen, en uw vloerder meet dat voor hij begint.",
        "Op het open plateau staat veel wind. Een woning in renovatie zonder ramen of met een open gevel koelt in de winter **snel af**, en koude lucht neemt weinig vocht op. Maak daarom **eerst de ruimte dicht** en laat pas dan de droger draaien, zo nodig met een kachel erbij.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "Voor **een dorpswoning die u kamer per kamer** opknapt: 50 liter per dag, compact en makkelijk te verplaatsen." },
      { key: "ttk350", waarom: "**Voor een nieuwe chape** over het hele gelijkvloers, nadat de oude vloer op volle grond eruit ging: 70 liter per dag." },
      { key: "teddh20", waarom: "Op een winterwerf brengt deze kachel van 20 kW (krachtstroom) een afgesloten ruimte op een temperatuur waarbij de droger vlot werkt." },
      { key: "ttv4500", waarom: "Deze ventilator houdt de lucht boven een verse chape in beweging, zodat de vloer **gelijkmatig** droogt en niet alleen vlak naast de droger." },
    ],
    levering: {
      kop: "Leveren in Lijsem: vlak over de taalgrens",
      alinea:
        "Lijsem ligt **net voorbij Landen**. We rijden over de E40 en het laatste stuk over binnenwegen, samen **ruim vijftig minuten**. Bij de reservatie kiest u een **leverdatum**; het precieze tijdstip spreken we daarna met u af, zoals overal in Wallonië. De technieker zet de toestellen op hun plaats, sluit ze aan en doet een eerste vochtmeting.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: haalbaar als u toch richting Antwerpen rijdt",
      alinea:
        "Ons afhaalpunt ligt **ruim vijftig minuten** rijden van Lijsem. Voor **één kleine droger** kan dat, vooral als u toch in de buurt van Antwerpen moet zijn. Een droger moet rechtop in de wagen staan. Voor een pakket met kachel en ventilator laat u beter leveren.",
    },
    buren: ["hannuit", "landen"],
    faq: [
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Werkt u met een Franstalige aannemer, geef dan bij de reservatie door wie op de werf aanwezig is, zodat we de levering met de juiste persoon afspreken.",
      },
      {
        q: "Hoe lang moet een nieuwe chape drogen voor er parket op mag?",
        a: "Dat hangt af van de dikte, de samenstelling, de temperatuur en de luchtvochtigheid. Parket vraagt een lager restvocht dan tegels. Met een droger en een ventilator gaat het sneller, maar laat de parketlegger altijd meten voor hij legt.",
      },
      {
        q: "Is een kachel nodig als de ramen nog niet geplaatst zijn?",
        a: "Een kachel in een open ruimte verwarmt vooral de buitenlucht. Sluit de raamopeningen eerst af met folie of plaat, zodat warmte en droge lucht binnen blijven. Pas dan heeft een kachel zin, en werkt de droger ook in de winter op een redelijk tempo.",
      },
      {
        q: "Kan ik één kamer tegelijk laten drogen?",
        a: "Ja, en bij een renovatie in fasen is dat vaak de beste aanpak. Een kleine droger in een gesloten kamer doet meer dan een grote in een open huis. Is de kamer droog, dan zet u het toestel in de volgende kamer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wasseiges",
    title: "Bouwdroger huren Wasseiges, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wasseiges? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wasseiges",
    kicker: "Provincie Luik · aan de Mehaigne, op de grens met Namen",
    rit: { afstand: "circa 100 km", tijd: "iets meer dan een uur" },
    intro: [
      "Wasseiges ligt aan de westrand van de provincie Luik, **tegen de grens met de provincie Namen**. De gemeente telt vier dorpen: **Wasseiges, Ambresin, Meeffe en Acosse**. De **Mehaigne** loopt er door een ondiepe vallei tussen de akkers.",
      "U vindt er **grote percelen bieten en graan**, hoeves langs de dorpsstraat en weinig verkavelingen. Een werf is hier meestal **een hoeve, een schuur of een dorpswoning** die verbouwd wordt, of een nieuwe woning aan de rand van een dorp. Vanuit Aartselaar rijden we er **iets meer dan een uur** over.",
    ],
    bouw: {
      kop: "Woningen dicht bij de rivier en schuren op het plateau",
      alineas: [
        "**Langs de Mehaigne** ligt de grond lager en vochtiger. Een oudere woning dicht bij het water heeft vaak een kelder of een gelijkvloers dat **koel en klam** aanvoelt, ook buiten de winter. Na een renovatie met nieuw pleisterwerk moet dat bouwvocht eruit. Komt er **water van onderuit**, dan lost een droger dat niet op en moet eerst de oorzaak aangepakt worden.",
        "Hoger op het plateau worden **schuren en stallen** omgebouwd tot woning. Een nieuwe betonvloer en opnieuw bepleisterde wanden in een grote open ruimte brengen **veel water tegelijk** binnen. Een grote droger samen met een ventilator die de lucht rondstuurt, laat zo'n ruimte gelijkmatig drogen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur die woning wordt**: een nieuwe betonvloer en vers pleisterwerk in één open ruimte. Hij haalt tot 110 liter per dag." },
      { key: "revolution", waarom: "Voor **een koele kelder in een huis aan de Mehaigne**: deze adsorptiedroger blijft ook bij lage temperatuur vocht uit de lucht halen." },
      { key: "ttv4500", waarom: "In een open schuur blijft vochtige lucht in de hoeken hangen. Deze ventilator **brengt ze in beweging**, zodat de hele ruimte gelijk opdroogt." },
      { key: "ttk350", waarom: "Voor **een dorpswoning in Ambresin of Meeffe** die verbouwd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Wasseiges: via de E40 en Hannuit",
      alinea:
        "Vanuit Aartselaar rijden we **iets meer dan een uur**, over de E40 en dan via Hannuit naar het zuiden. Levering in Wallonië gebeurt **op afspraak**: u kiest bij de reservatie een leverdatum, en wij bellen om het uur af te spreken. Ligt de werf op een hoeve aan een onverharde weg, meld dan **hoe breed en hoe stevig** de toegang is.",
    },
    afhalen: {
      kop: "Afhalen vanuit Wasseiges: een rit die zelden loont",
      alinea:
        "Heen en terug naar Aartselaar bent u **ruim twee uur onderweg**. Voor een schuur of een volledige woning heeft u meestal meer dan één toestel nodig, en dat past niet in een gewone wagen. **Laat dan leveren**: de technieker brengt alles in één rit en zet het meteen op de juiste plaats.",
    },
    buren: ["hannuit", "braives", "eghezee"],
    faq: [
      {
        q: "Mijn huis ligt vlak bij de Mehaigne. Is het vocht in de kelder bouwvocht?",
        a: "Niet altijd. Een kelder dicht bij een rivier kan na een natte periode water van buitenaf krijgen. Bouwvocht na een renovatie verdwijnt met een droger, maar water dat blijft toestromen komt terug. Laat in dat geval eerst de oorzaak onderzoeken.",
      },
      {
        q: "Wat doet een adsorptiedroger anders dan een gewone bouwdroger?",
        a: "Een condensdroger koelt de lucht af tot het vocht condenseert, en dat lukt slecht als de ruimte zelf al koel is. Een adsorptiedroger haalt het vocht met een droogmiddel uit de lucht en blijft daardoor ook in een koude kelder werken.",
      },
      {
        q: "Moet een omgebouwde schuur volledig dicht zijn voor ik droog?",
        a: "Zo dicht als het gaat. Door open poorten of raamopeningen ontsnapt de droge lucht en komt vochtige buitenlucht binnen. Sluit openingen af met folie of plaat. Dan haalt de droger het vocht uit muren en vloer in plaats van uit de buitenlucht.",
      },
      {
        q: "Leveren jullie ook over de provinciegrens, in Éghezée?",
        a: "Ja, we leveren ook in Éghezée en de andere gemeenten van de provincie Namen, en die hebben elk een eigen pagina. Voor de planning maakt de provinciegrens niets uit: we combineren de adressen in de streek zoveel mogelijk.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "braives",
    title: "Bouwdroger huren Braives, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Braives? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Braives",
    kicker: "Provincie Luik · de Mehaigne en de oude heerweg",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Braives ligt in **de vallei van de Mehaigne**, waar het open plateau van Haspengouw overgaat in een landschap met meer reliëf. Bij de gemeente horen **Avennes, Ciplet, Fallais, Fumal, Latinne, Tourinne en Ville-en-Hesbaye**. Vanuit Aartselaar rijden we er **ruim een uur** over.",
      "In de Romeinse tijd liep hier **de heerweg van Bavay naar Tongeren**. Vandaag is Braives een landbouwgemeente met **hoeves in baksteen en kalksteen**, dorpskernen in het dal en nieuwere woningen op de hellingen erboven.",
    ],
    bouw: {
      kop: "Stenen huizen in het dal, nieuwbouw op de flank",
      alineas: [
        "**In het dal van de Mehaigne** staan oudere huizen met een sokkel van **kalksteen** en muren van baksteen. Dikke muren blijven lang koud, en een koude muur geeft zijn vocht traag af. Zo'n huis voelt na een renovatie daarom lang fris en vochtig aan. **Warmte en luchtbeweging** helpen daar vaak meer dan een tweede droger.",
        "Op de hellingen en het plateau gaat het meestal om **nieuwbouw en verbouwingen**. Daar draait alles om de planning: **chape en pleisterwerk** moeten droog zijn voor de afwerking, en in een natte herfst of winter loopt dat uit. Een droger die past bij het volume van de woning helpt u die planning te halen.",
      ],
    },
    toestellen: [
      { key: "teddh30", waarom: "**Voor een stenen huis dat lang koud blijft**: deze kachel van 30 kW op krachtstroom brengt het gelijkvloers op een temperatuur waarbij de droger goed werkt." },
      { key: "ttv4500", waarom: "Langs **een dikke muur met een kalkstenen sokkel** blaast hij de vochtige luchtlaag weg, zodat de wand zijn vocht sneller afgeeft." },
      { key: "ttk350", waarom: "Voor **nieuwbouw op de helling** boven de Mehaigne: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor **een hoeve die in één keer gerenoveerd wordt**, met nieuwe vloeren en pleisterwerk in alle vleugels: 110 liter per dag." },
    ],
    levering: {
      kop: "Leveren in Braives: de E40 en dan het dal in",
      alinea:
        "We rijden **ruim een uur** vanaf Aartselaar, over de E40 en dan zuidwaarts het dal van de Mehaigne in. U legt bij de reservatie een **leverdatum** vast, en omdat we in Wallonië op afspraak leveren, stemmen we het uur nog met u af. Geef in de smalle dorpsstraten door waar de bestelwagen even kan stilstaan. De technieker zet de toestellen daarna per ruimte op.",
    },
    afhalen: {
      kop: "Afhalen: meer dan twee uur heen en terug",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ruim een uur** van Braives. Moet u toch naar Antwerpen, dan kunt u een kleine droger meenemen. Voor een stenen huis of een hoeve laat u beter **leveren**: daar bepaalt de opstelling van droger, kachel en ventilator hoe snel het droogt.",
    },
    buren: ["hannuit", "wasseiges", "burdinne", "geer"],
    faq: [
      {
        q: "Waarom droogt mijn stenen huis aan de Mehaigne zo traag?",
        a: "Kalksteen en dikke baksteenmuren houden de kou vast, en koude muren geven hun vocht traag af. Zolang de ruimte onder 15 °C blijft, werkt een condensdroger bovendien minder goed. Een kachel erbij en een ventilator langs de natste wand maken dan meer verschil dan een groter toestel.",
      },
      {
        q: "Hoe pakken jullie een hoeve met meerdere vleugels aan?",
        a: "Per vleugel, met de deuren tussen de delen dicht. Een droger in de ene vleugel doet weinig voor de vleugel ernaast. We bekijken het volume per ruimte en zetten waar nodig een extra toestel of een ventilator bij.",
      },
      {
        q: "Is een kelder in het dal van de Mehaigne altijd vochtig?",
        a: "Niet altijd. Dicht bij de rivier kan het grondwater wel hoger staan, en een oude kelder zonder waterdichte laag merkt dat. Na een renovatie haalt een droger het bouwvocht eruit. Blijft de muur onderaan nat, dan komt er water van buitenaf bij en moet die oorzaak eerst aangepakt worden.",
      },
      {
        q: "Wanneer kan de schilder na het pleisteren beginnen?",
        a: "Zodra het pleisterwerk droog genoeg is voor de verf die hij gebruikt. Hoe lang dat duurt, hangt af van de laagdikte, de temperatuur en de luchtvochtigheid. Een droger in een gesloten, verwarmde ruimte versnelt het, maar laat de schilder meten voor hij begint.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "burdinne",
    title: "Bouwdroger huren Burdinne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Burdinne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Burdinne",
    kicker: "Provincie Luik · in de vallei van de Burdinale",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Burdinne ligt in het zuiden van Waals Haspengouw, waar het plateau afhelt naar **het Maasdal**. De gemeente draagt de naam van **de Burdinale**, een beek die door een groen dal naar de Mehaigne loopt. Naast het dorp zelf horen **Hanneche, Lamontzée, Marneffe en Oteppe** erbij.",
      "Burdinne maakt deel uit van **het natuurpark van de valleien van de Burdinale en de Mehaigne**. U ziet er vooral **oude hoeves en dorpshuizen** tussen akkers en bosjes, en weinig grote verkavelingen. Wie hier bouwt, verbouwt dus meestal **een bestaand pand**. Vanuit Aartselaar rijden we er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Oude hoeves en huizen in een vochtig beekdal",
      alineas: [
        "Het dal van de Burdinale is smal en deels bebost, en **de lucht blijft er langer vochtig** dan op het open plateau. Een woning in het dal droogt na een renovatie daardoor moeilijk vanzelf. Wie de ramen openzet, **laat vaak meer vocht binnen** dan er naar buiten gaat. Houd de ramen dus dicht en laat een droger het werk doen.",
        "**Oude hoeves en grote woningen** hebben hier muren van baksteen en kalksteen, vaak zonder vochtkering. Nieuw **kalkpleisterwerk** of een nieuwe vloer brengt water in die muren, en dat moet er geleidelijk uit. Te snel en te warm drogen kan oude materialen doen scheuren. Daarom stemmen we **de opstelling af op het gebouw**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een oude hoeve in het dal** die vleugel per vleugel hersteld wordt: 70 liter per dag, en makkelijk naar de volgende vleugel te verplaatsen." },
      { key: "revolution", waarom: "Voor **een koele kelder of berging**: deze adsorptiedroger blijft ook bij lage temperatuur vocht uit de lucht halen, waar een condensdroger traag wordt." },
      { key: "teddh20", waarom: "Deze kachel van 20 kW op krachtstroom warmt een kamer met oude muren op, zodat de droger beter werkt. Stel hem gematigd in om het **pleisterwerk niet te forceren**." },
      { key: "ttk170", waarom: "Voor **een dorpshuis in Hanneche of Lamontzée** waar u per kamer werkt: compact, met 50 liter per dag." },
    ],
    levering: {
      kop: "Leveren in Burdinne: het laatste stuk door het groen",
      alinea:
        "We rijden **ruim een uur** vanaf Aartselaar, over de E40 en dan zuidwaarts over de landwegen van het plateau. De **leverdatum** kiest u zelf bij de reservatie; het tijdstip maken we op afspraak met u vast. In het dal zijn de wegen smal en soms steil. Meld daarom of de bestelwagen **tot aan het huis** kan.",
    },
    afhalen: {
      kop: "Zelf ophalen in Aartselaar: reken op een halve dag",
      alinea:
        "Vanuit Burdinne bent u voor het afhalen **ruim twee uur** onderweg, heen en terug. Dat loont alleen als u toch in de buurt van Antwerpen bent. Bij levering doet de technieker bovendien **een eerste vochtmeting**, zodat u later kunt nagaan of het droogt.",
    },
    buren: ["braives", "heron"],
    faq: [
      {
        q: "Waarom droogt een huis in het dal van de Burdinale zo moeizaam?",
        a: "In een smal, bebost dal is de lucht vaak vochtiger dan op het plateau. Wie dan de ramen openzet, laat vochtige buitenlucht binnen in plaats van droge. Een droger in een gesloten ruimte werkt los van het weer en haalt het vocht wel uit de lucht.",
      },
      {
        q: "Kan te snel drogen schade geven aan oude muren?",
        a: "Ja. Kalkpleister en oude baksteen hebben tijd nodig, en een ruimte die in korte tijd sterk opwarmt kan scheurtjes geven. Bij oude woningen kiezen we daarom liever voor matige warmte en een droger die gestaag doorwerkt dan voor een te zware combinatie.",
      },
      {
        q: "Mag een bouwdroger in een bewoonde kamer blijven staan?",
        a: "Ja, als er ruimte rond het toestel is en de afvoerslang of het opvangreservoir goed staat. Een droger maakt wel geluid. Blijft u in het huis wonen, zet hem dan bij voorkeur in een kamer waar 's nachts niemand slaapt.",
      },
      {
        q: "Hoe vaak moet het waterreservoir van de droger geleegd worden?",
        a: "Dat hangt af van hoeveel vocht er in de ruimte zit. In de eerste dagen na het pleisteren kan een reservoir een paar keer per dag vol zijn. Kunt u een afvoerslang naar een afvoer of naar buiten leiden, dan hoeft u niet te legen. Vermeld bij de reservatie of er een afvoer in de buurt is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "geer",
    title: "Bouwdroger huren Geer, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Geer? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Geer",
    kicker: "Provincie Luik · langs de jonge Jeker",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Geer draagt de Franse naam van **de Jeker**, die hier nog een smalle beek is op weg naar Tongeren en Maastricht. Ze stroomt langs **Hollogne-sur-Geer**, en verder horen **Boëlhe, Darion, Ligney, Lens-Saint-Servais en Omal** bij de gemeente.",
      "Het is een open landbouwstreek met **vierkantshoeves**, bieten en graan, en dorpen die langs de beekvallei gegroeid zijn. Onder de leem zit **krijt** met een belangrijke grondwaterlaag. Vanuit Aartselaar rijden we **ruim een uur** naar Geer.",
    ],
    bouw: {
      kop: "Een beekdal in het plateau, hoeves op de rand",
      alineas: [
        "Langs de Jeker liggen de dorpshuizen **lager dan de akkers** eromheen. Na een natte winter staat het grondwater in het dal hoger, en een oude kelder of een vloer op volle grond **merkt dat**. Ga bij een renovatie daarom eerst na of er nog water van onderen komt. Pas als de oorzaak weg is, heeft drogen zin.",
        "Hoger op het plateau staan **gesloten hoeves** met een woonhuis, stallen en schuren rond een koer. Wie er een woning of een vakantieverblijf van maakt, giet **nieuwe vloeren** en pleistert grote wandoppervlakken. Zo'n project verloopt in fases. Een droger die van vleugel naar vleugel meeschuift, houdt de afwerking op schema.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis aan de Jeker** na een renovatie van het gelijkvloers: 70 liter per dag, op een standaard stopcontact." },
      { key: "radiaal2250", waarom: "Over **een vernieuwde vloer op volle grond** die nat blijft, blaast deze radiaalventilator gericht lucht tot in de hoeken." },
      { key: "ttk650", waarom: "**Voor een hoevevleugel met nieuwe vloer en pleisterwerk** in één open volume: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Stallen en schuren zijn nooit verwarmd geweest. Deze kachel van 30 kW op krachtstroom brengt de ruimte op temperatuur, zodat **de droger goed kan werken**." },
    ],
    levering: {
      kop: "Leveren in Geer: over de E40, afrit Borgworm",
      alinea:
        "We nemen **de E40 tot Borgworm** en rijden dan een paar kilometer westwaarts naar de Jeker, samen **ruim een uur** vanaf Aartselaar. Bij het reserveren duidt u een **leverdatum** aan, waarna we het uur van levering telefonisch met u afspreken. Heeft de hoeve een binnenkoer, meld dan **of de poort hoog genoeg is** voor een bestelwagen. Anders laden we buiten uit.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Geer meestal een omweg",
      alinea:
        "Heen en terug bent u **ruim twee uur** onderweg, en wie in de streek werkt, komt zelden langs Antwerpen. Een levering bespaart u die rit. De technieker die de toestellen brengt, noteert bovendien **een eerste vochtwaarde**, zodat u later ziet of het droogt.",
    },
    buren: ["hannuit", "braives", "berloz", "borgworm"],
    faq: [
      {
        q: "Komt een kelder dicht bij de Jeker vaker in het grondwater te staan?",
        a: "Dat kan, vooral na een natte winter, wanneer het water in het dal hoger staat. Een droger haalt bouwvocht uit muren en vloer, maar geen water dat blijft toestromen. In dat geval moet eerst de waterdichting of de afvoer in orde komen.",
      },
      {
        q: "Hoe droog ik een stal die een woonruimte wordt?",
        a: "In fases en met de ruimte afgesloten. Maak eerst de openingen dicht, giet dan de nieuwe vloer en laat daarna een grote droger met een kachel draaien. Een oude stal heeft koude muren, en zonder warmte verloopt het drogen er traag.",
      },
      {
        q: "Wie moet er op de werf zijn bij de levering?",
        a: "Iemand die de toegang kan openen en weet in welke ruimtes de toestellen moeten komen. Dat mag ook uw aannemer zijn. Geef zijn naam en telefoonnummer door bij de reservatie, dan maken we de afspraak rechtstreeks met hem.",
      },
      {
        q: "Hoeveel weken staat een droger in een hoeve na het gieten van de vloer?",
        a: "Dat hangt af van de dikte van de chape, de temperatuur in de ruimte en de luchtvochtigheid. In een koude stal met een dikke vloer duurt het langer dan in een verwarmde woning. Laat de vloerder meten voor hij begint, want alleen die meting zegt of de vloer klaar is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "berloz",
    title: "Bouwdroger huren Berloz, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Berloz? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Berloz",
    kicker: "Provincie Luik · tegen de Limburgse grens",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur" },
    intro: [
      "Berloz is een kleine landbouwgemeente met drie dorpen: **Berloz, Corswarem en Rosoux-Crenwick**. Ze grenst in het noorden aan **Gingelom** in Limburg, en Borgworm is de dichtstbijzijnde stad. Vanuit Aartselaar rijden we er **ongeveer een uur** over.",
      "Aan beide kanten van de taalgrens ziet het landschap er hetzelfde uit: **glooiende leemakkers**, bieten en graan, en hier en daar fruitbomen. De dorpen groeiden rond een kerk en enkele grote **hoeves**. Langs de toegangswegen staan woningen uit de tweede helft van de vorige eeuw, en er kwamen enkele nieuwe kavels bij.",
    ],
    bouw: {
      kop: "Hoeves, naoorlogse woningen en de leem eronder",
      alineas: [
        "**Woningen uit de jaren zestig en zeventig** worden hier volop gerenoveerd: isolatie, nieuwe ramen en vaak een nieuwe vloer met vloerverwarming. Daarvoor komt er **een dikke chape**, en die moet droog genoeg zijn voor u de vloerverwarming opstart en er tegels of parket op legt.",
        "Op **leemgrond** zakt regenwater traag weg. Een kruipkelder of een vloer op volle grond kan daardoor vochtiger zijn dan u verwacht. **Bouwvocht verdwijnt met een droger**, maar vocht dat uit de grond blijft komen, vraagt een andere aanpak.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwe chape met vloerverwarming** in een gerenoveerde woning: 70 liter per dag, voor een volledig gelijkvloers." },
      { key: "ttv4500", waarom: "Over een groot vloeroppervlak houdt deze ventilator de lucht in beweging, zodat **de chape overal gelijk** droogt en niet alleen naast de droger." },
      { key: "ttk170", waarom: "**Voor een badkamer of slaapkamer** die apart opnieuw gepleisterd wordt: compact, zuinig met 0,75 kW en makkelijk naar boven te dragen." },
      { key: "ttk650", waarom: "Voor **een hoeve in Corswarem of Rosoux-Crenwick** met grote volumes onder het dak: 110 liter per dag." },
    ],
    levering: {
      kop: "Leveren in Berloz: over de E40 tot Borgworm",
      alinea:
        "We rijden **ongeveer een uur** vanaf Aartselaar, over de E40 tot de afrit Borgworm en dan een paar kilometer noordwaarts. Met de **leverdatum** die u bij de reservatie kiest, plannen we de rit; het juiste uur volgt op afspraak. De technieker plaatst en regelt de toestellen en legt uit **hoe u het reservoir leegt** of waar de afvoerslang heen moet.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een lange rit",
      alinea:
        "Ons afhaalpunt ligt **ongeveer een uur** rijden van Berloz, dus u bent twee uur onderweg. Voor één klein toestel voor een badkamer kan dat, op voorwaarde dat de droger rechtop in uw wagen past. Voor een chape met vloerverwarming laat u beter leveren, want dan telt de opstelling mee.",
    },
    buren: ["gingelom", "borgworm", "geer"],
    faq: [
      {
        q: "Wanneer mag de vloerverwarming aan na het gieten van de chape?",
        a: "Dat bepaalt de leverancier van de chape of van de vloerverwarming. Meestal gebeurt het na enkele weken, met een opstartschema waarbij de temperatuur stap voor stap stijgt. Een droger versnelt het drogen, maar vervangt dat schema niet. Vraag uw chapeur naar zijn richtlijnen.",
      },
      {
        q: "Is een kruipkelder op leemgrond vaak vochtig?",
        a: "Op leemgrond zit er vaak meer vocht in een kruipkelder dan op zand, omdat het water er traag wegzakt. Ga bij een renovatie na of het vocht in de vloer bouwvocht is of uit de grond komt. Komt het uit de grond, dan helpen ventilatie of een vochtscherm meer dan een droger.",
      },
      {
        q: "Leveren jullie ook aan de Limburgse kant, in Gingelom?",
        a: "Ja. Gingelom en de andere Limburgse gemeenten aan de taalgrens hebben elk een eigen pagina, en we leveren er ook. Aan beide kanten van de grens vindt u dezelfde leem en dezelfde soort woningen, dus ook de aanpak is dezelfde.",
      },
      {
        q: "Kan ik een bouwdroger zelf naar boven dragen?",
        a: "Onze kleinste droger van 50 liter per dag draagt u met twee personen de trap op. De grotere toestellen zijn een stuk zwaarder. Bij een levering brengt de technieker ze zelf naar de juiste kamer, ook als die op een verdieping ligt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "borgworm",
    title: "Bouwdroger huren Borgworm, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Borgworm? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Borgworm",
    kicker: "Luik · het centrum van Waals Haspengouw",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Borgworm, in het Frans **Waremme**, is de centrumstad van Waals Haspengouw. De stad ligt aan de Jeker, die hier Geer heet, en heeft een station op **de spoorlijn Brussel-Luik**. Via de E40 bent u snel in Luik of Brussel. Vanuit ons magazijn in Aartselaar rijden we er ruim een uur over.",
      "Bij de stad horen ook Bettincourt, Bleret, Bovenistier, Grand-Axhe, Lantremange en Oleye. Daar ziet u nog **gesloten hoeves** tussen de akkers, naast nieuwe woonwijken van mensen die in Luik of Brussel werken.",
    ],
    bouw: {
      kop: "Stationswijk, verkavelingen en hoeves",
      alineas: [
        "Rond het station staan **oudere rijwoningen en burgerhuizen**, vaak met een kelder en zonder vochtkering. Breekt u er een badkamer uit of laat u opnieuw bepleisteren, dan geeft de oude baksteen zijn water traag af. Een droger met een ventilator ernaast doet dan meer dan een open raam.",
        "In de deelgemeenten gaat het vaker om nieuwbouw in een verkaveling of om **een schuur die woning wordt**. Zo'n schuur heeft grote, hoge ruimtes en vaak een dikke chape. Ga bij het samenstellen van het droogpakket uit van het volume van de ruimte, niet alleen van de vloeroppervlakte.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling**: 70 liter per dag en geschikt tot ongeveer 400 m³, genoeg voor een gelijkvloers met verse chape." },
      { key: "ttk650", waarom: "Voor **een verbouwde schuur of stal** met hoge plafonds en een dikke dekvloer: 110 liter per dag en geschikt tot ongeveer 600 m³." },
      { key: "ttv4500", waarom: "Zet de lucht langs de **oude bakstenen muren van een stationswoning** in beweging, zodat het pleisterwerk gelijkmatig droogt." },
      { key: "ttk170", waarom: "Voor een appartement of een bovenverdieping in het centrum: compact, 0,75 kW op een standaard stopcontact en makkelijk de trap op." },
    ],
    levering: {
      kop: "Leveren in Borgworm: op afspraak, via de E40",
      alinea:
        "We rijden **via de E40** naar Borgworm, ruim een uur vanuit Aartselaar. Bij de reservatie kiest u een leverdatum. In Wallonië leveren we **op afspraak**, dus het uur leggen we samen met u vast. Hebt u een hoeve met binnenkoer, meld dan of de bestelwagen door de poort kan. De technieker zet de toestellen meteen in de natste ruimtes.",
    },
    afhalen: {
      kop: "Afhalen vanuit Borgworm kost een halve dag",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. Met het terugbrengen erbij legt u die afstand vier keer af. Een droger moet bovendien **rechtop vervoerd** worden. Voor één klein toestel kan het, maar voor een volledig pakket is leveren de verstandigste keuze.",
    },
    buren: ["berloz", "oerle", "remicourt", "donceel", "faimes"],
    faq: [
      {
        q: "Wij verbouwen een schuur van een vierkantshoeve. Hoeveel drogers zijn nodig?",
        a: "Dat hangt af van het volume van de schuur en de dikte van de chape. Bij hoge plafonds rekenen we met kubieke meters, niet met vierkante meters. Geef de afmetingen door bij de reservatie, dan stellen we de combinatie van drogers en ventilatoren vooraf samen.",
      },
      {
        q: "Komen jullie ook in Bovenistier, Oleye of Grand-Axhe?",
        a: "Ja, we leveren in alle deelgemeenten van Borgworm. Meld bij een adres op het platteland of er een poort of een smalle oprit is. Dan weet de technieker hoe dicht hij met de bestelwagen bij de deur kan komen.",
      },
      {
        q: "Wat doe ik eerst als er water in mijn bouwput of kelder staat?",
        a: "Pomp eerst het staande water weg en zorg dat er geen nieuw water bijkomt. Een bouwdroger haalt vocht uit de lucht, de chape en de muren, maar geen plassen. Daarna plaatsen we de droger en meet de technieker hoe nat vloer en muren nog zijn.",
      },
      {
        q: "Kan ik een bouwdroger huren voor een oude woning bij het station?",
        a: "Ja. In een oudere rijwoning zonder vochtkering meet de technieker bij de start hoe nat de muren zijn. Bij de ophaling ziet u dan of het bouwvocht weg is, of dat er vocht van onderuit blijft komen dat een andere aanpak vraagt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oerle",
    title: "Bouwdroger huren Oerle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oerle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oerle",
    kicker: "Luik · aan de Jeker, tegen de taalgrens",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Oerle, in het Frans **Oreye**, ligt in het noorden van Waals Haspengouw, **tegen de taalgrens met Tongeren**. Bij de gemeente horen Bergilers, Grandville, Lens-sur-Geer en Otrange, landbouwdorpen op het leemplateau. Vanuit Aartselaar rijden we er ruim een uur over.",
      "Door Lens-sur-Geer en Oreye stroomt **de Jeker**, hier Geer genoemd, op weg naar Tongeren en Maastricht. Een deel van de huizen staat in die smalle beekvallei, een ander deel hoger op het plateau. Dat verschil merkt u bij een renovatie.",
    ],
    bouw: {
      kop: "Huizen in de beekvallei en hoeves op het plateau",
      alineas: [
        "**Onderaan bij de Jeker** ligt de grond lager en vochtiger. Oudere huizen hebben er vaak een koud, klam gelijkvloers en bakstenen muren in kalkmortel zonder vochtkering. Na een renovatie wilt u weten welk vocht bouwvocht is. Dat meet de technieker bij de plaatsing.",
        "**Op het plateau** staan de grote hoeves en de nieuwere woningen langs de dorpswegen. Wie een hoeve opdeelt in woningen, legt veel nieuwe chape en pleisterwerk tegelijk, in ruimtes die in de winter moeilijk warm te krijgen zijn. Onder 15 °C verliest een condensdroger rendement, dus komt er dan een kachel bij.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koud gelijkvloers bij de Jeker**: deze adsorptiedroger neemt ook bij lage temperatuur vocht op, waar een condensdroger traag wordt. Hij droogt via slangen." },
      { key: "ttk350", waarom: "Voor een hoeve die woning wordt: 70 liter per dag, geschikt tot ongeveer 400 m³ per droogzone." },
      { key: "teddh30", waarom: "Brengt **een onverwarmde hoeveruimte** in de winter eerst op temperatuur, zodat de droger zijn volle capaciteit haalt. De kachel vraagt een aansluiting op 400 V krachtstroom." },
      { key: "radiaal2250", waarom: "Blaast gericht over een natte vloer of in de hoek tegen een oude buitenmuur, waar het vocht in een oud huis het langst blijft zitten." },
    ],
    levering: {
      kop: "Leveren in Oerle: via Tongeren of via de E40",
      alinea:
        "Oerle ligt tussen Tongeren en de E40 bij Borgworm. We nemen de route die die dag het vlotst rijdt, ruim een uur vanuit Aartselaar. U kiest **een leverdatum** bij de reservatie, waarna we de levering met u afspreken. Zeg langs welke kant van de hoeve we best uitladen. De technieker zet de toestellen per ruimte en stelt ze in.",
    },
    afhalen: {
      kop: "Zelf afhalen loont vanuit Oerle zelden",
      alinea:
        "Naar Aartselaar is het **ruim een uur rijden**, en voor ophalen en terugbrengen maakt u die rit twee keer heen en terug. Voor een renovatie die weken duurt, is dat veel tijd voor één toestel. Bij levering horen de plaatsing en **een vochtmeting bij de start** erbij.",
    },
    buren: ["crisnee", "borgworm", "tongeren-borgloon"],
    faq: [
      {
        q: "Mijn huis in Lens-sur-Geer ligt laag bij de beek. Helpt een bouwdroger?",
        a: "Voor bouwvocht na een renovatie of een lek wel. Komt het vocht na elke natte periode terug, dan zit het in de grond of in de muurvoet en lost een droger het niet blijvend op. De technieker meet bij de start welk van de twee het is.",
      },
      {
        q: "Werkt een bouwdroger in een onverwarmde hoeve in de winter?",
        a: "Een condensdroger werkt, maar trager zodra het kouder is dan 15 °C. In een koude hoeveruimte zetten we daarom een kachel bij, of kiezen we de adsorptiedroger, die ook in de kou vocht opneemt. Meld bij de reservatie of er verwarming is.",
      },
      {
        q: "Leveren jullie ook aan de Vlaamse kant, in Tongeren?",
        a: "Ja. Tongeren-Borgloon heeft een eigen pagina en valt ook in ons leveringsgebied. Voor een werf vlak aan de taalgrens maakt het voor de planning weinig uit aan welke kant het adres ligt.",
      },
      {
        q: "Hoe droog ik een oude muur in kalkmortel zonder hem te beschadigen?",
        a: "Rustig en gelijkmatig. Oude baksteen en kalkmortel geven hun water traag af en kunnen scheuren als ze te snel of te ongelijk drogen. Een droger met wat luchtbeweging langs de muur werkt beter dan veel warmte op één plek.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "crisnee",
    title: "Bouwdroger huren Crisnée, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Crisnée? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Crisnée",
    kicker: "Luik · tussen het plateau en de Luikse rand",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Crisnée ligt **aan de oostrand van Waals Haspengouw**, waar het open landbouwplateau overgaat in de rand van Luik. Bij de gemeente horen Fize-le-Marsal, Kemexhe, Odeur en Thys, dorpen die rond hun hoeves gegroeid zijn.",
      "Door de nabijheid van **de E40** kwamen er de voorbije decennia verkavelingen bij, voor gezinnen die in Luik werken en buiten willen wonen. Naast de oude hoevebouw staat er dus veel nieuwbouw. Vanuit Aartselaar zijn we er in ruim een uur.",
    ],
    bouw: {
      kop: "Nieuwbouw in de verkaveling, renovatie in de dorpskern",
      alineas: [
        "**In een nieuwe verkaveling** draait bouwdroging om de planning. De chape moet droog zijn voor de parketlegger of de tegelzetter begint, het pleisterwerk voor de schilder komt. Al dat bouwvocht moet de woning uit voor u er intrekt.",
        "**In de dorpskernen** gaat het om oudere woningen en hoeves in baksteen. Daar wordt vaak een keuken of badkamer vernieuwd terwijl het gezin in huis blijft. Een compact toestel op een standaard stopcontact past dan beter dan de grootste droger.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de nieuwbouw in een verkaveling bij Crisnée**: met 70 liter per dag houdt hij een gelijkvloers met verse chape op schema." },
      { key: "ttv4500", waarom: "In een open nieuwbouwplan zet hij de lucht over de hele vloer in beweging, zodat de chape **overal gelijkmatig** droogt en niet alleen naast de droger." },
      { key: "ttk170", waarom: "Voor een **badkamer of keuken in een bewoond huis**: compact, 0,75 kW, en hij past in de ruimte die u renoveert." },
      { key: "ttk650", waarom: "Voor een grote woning of verbouwde hoeve waar alles tegelijk gechapeerd en bepleisterd wordt: 110 liter per dag, geschikt tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Crisnée: vlak bij de E40",
      alinea:
        "Crisnée ligt **dicht bij de E40**, ruim een uur rijden vanuit Aartselaar. U kiest **een leverdatum** wanneer u boekt. Omdat we in Wallonië op afspraak leveren, leggen we het moment vooraf met u vast. In een nieuwbouw vraagt de technieker waar de chape het dikst ligt. Daar komt de droger, met de ventilator ernaast.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is vanuit Crisnée een lange rit",
      alinea:
        "Ons afhaalpunt ligt op **ruim een uur rijden**, dus alleen het ophalen kost u al een halve dag. Een droger moet bovendien rechtop in de wagen. Voor een nieuwbouw met meerdere toestellen is leveren eenvoudiger: alles komt in één rit en wordt ter plaatse ingesteld.",
    },
    buren: ["oerle", "fexhe-le-haut-clocher", "awans", "juprelle"],
    faq: [
      {
        q: "Wanneer mag de parket op de chape in onze nieuwbouw in Crisnée?",
        a: "Zodra de chape onder de waarde zit die de parketlegger opgeeft. Hij meet het restvocht zelf, maar met een droger van het juiste formaat haalt u die waarde sneller. Onze technieker meet bij de start, zodat u weet van waar u vertrekt.",
      },
      {
        q: "Kan een bouwdroger blijven draaien terwijl wij in het huis wonen?",
        a: "Ja. Zet de droger in de ruimte die gerenoveerd wordt en houd de deur dicht. Dan droogt die ruimte sneller en merkt de rest van het huis er weinig van. De kleinste droger draait op een standaard stopcontact.",
      },
      {
        q: "Hoeveel toestellen heeft een nieuwbouwwoning nodig?",
        a: "Dat hangt af van het volume, de dikte van de chape en de hoeveelheid pleisterwerk. Voor een gezinswoning is het vaak een droger per bouwlaag met een ventilator erbij. In de calculator ziet u de prijs van het pakket voor u reserveert.",
      },
      {
        q: "Rijden jullie ook naar Kemexhe en Odeur?",
        a: "Ja, we leveren in alle deelgemeenten van Crisnée, ook in de kleinere dorpen. Ligt het adres aan een landweg, meld dan of de bestelwagen er kan keren. Dan houdt de technieker daar rekening mee.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "donceel",
    title: "Bouwdroger huren Donceel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Donceel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Donceel",
    kicker: "Luik · een landelijke gemeente bij Borgworm",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Donceel is een kleine landbouwgemeente in de buurt van Borgworm, met de dorpen Haneffe, Jeneffe en Limont. U vindt er **het open leemplateau** van Waals Haspengouw: akkers, verspreide hoeves en dorpen langs een paar wegen.",
      "Een stedelijke kern is er niet. Wie hier bouwt of verbouwt, werkt meestal aan **een oud huis met dikke muren** of aan een nieuwe woning aan de rand van een dorp. Vanuit Aartselaar rijden we er in ruim een uur naartoe.",
    ],
    bouw: {
      kop: "Dikke muren, koude ruimtes en verse chape",
      alineas: [
        "Een oude hoeve of dorpswoning heeft **dikke bakstenen muren** die veel water vasthouden. Na nieuw pleisterwerk of een daklek droogt zo'n muur langzaam. Een vochtmeting bij de start toont van waar u vertrekt, zodat u later ziet hoe ver het drogen gevorderd is.",
        "Op het open plateau heeft de wind vrij spel, en **een casco zonder ramen koelt snel af**. Giet u in de winter een chape, dan vertraagt het drogen zodra het binnen kouder is dan 15 °C. Een elektrische kachel naast de droger houdt de werf op temperatuur.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "Voor **een oude woning die per verdieping gerenoveerd wordt**: 70 liter per dag, geschikt tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "**Voor een winterwerf op het plateau**: houdt een casco boven 15 °C, zodat de condensdroger rendement haalt. Hij werkt op 400 V krachtstroom." },
      { key: "ttv4500", waarom: "Voert de verzadigde lucht af langs **een dikke bakstenen muur**, zodat die muur gelijkmatiger droogt." },
      { key: "ttk170", waarom: "Voor een kleinere klus, zoals een badkamer of een slaapkamer na een daklek: compact, 0,75 kW en makkelijk te verplaatsen." },
    ],
    levering: {
      kop: "Leveren in Donceel: via de E40 en de landwegen",
      alinea:
        "We rijden via de E40 tot bij Borgworm en daarna het plateau op, ruim een uur in totaal. U duidt bij de reservatie **een leverdatum** aan; het precieze moment spreken we met u af. Ligt het adres aan een smalle landweg of achter een hoevepoort, zeg het vooraf. Dan weet de technieker hoe hij er komt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Donceel kost een flink stuk van de dag",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden**, en ophalen en terugbrengen betekent twee keer heen en terug. Voor een oude woning die lang moet drogen, is dat zelden de moeite. Bij levering meet de technieker **de muren bij de start**, en dat wilt u in een oud huis weten.",
    },
    buren: ["faimes", "remicourt", "borgworm", "verlaine"],
    faq: [
      {
        q: "Hoe lang duurt het drogen van een oude hoeve na een renovatie?",
        a: "Dat hangt af van de muurdikte, het materiaal, de temperatuur en de hoeveelheid vocht. Een vaste termijn geven we daarom niet. De technieker meet bij de start, zodat u later kunt vergelijken hoeveel vocht er al uit is.",
      },
      {
        q: "Kan ik in de winter een chape laten drogen in een onverwarmde nieuwbouw?",
        a: "Ja, maar dan met warmte erbij. Koude lucht neemt weinig vocht op, en onder 15 °C werkt een condensdroger traag. Een elektrische kachel naast de droger houdt de ruimte op temperatuur. Let wel: die kachel vraagt een aansluiting op 400 V.",
      },
      {
        q: "Leveren jullie ook in Haneffe, Jeneffe en Limont?",
        a: "Ja, die deelgemeenten van Donceel vallen in ons leveringsgebied. Bij een adres op het platteland vragen we bij de reservatie hoe de bestelwagen het best tot bij de woning komt, vooral bij een hoeve met binnenkoer.",
      },
      {
        q: "Mijn dak lekte en een slaapkamer is nat. Is één droger genoeg?",
        a: "Voor één kamer volstaat meestal de kleinste droger, eventueel met een ventilator tegen de natste muur. Laat eerst het dak herstellen, anders komt er water bij. Is ook de isolatie onder het dak nat, meld het dan, want die droogt anders dan een muur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "faimes",
    title: "Bouwdroger huren Faimes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Faimes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Faimes",
    kicker: "Luik · vijf dorpen op het leemplateau",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Faimes ligt **ten zuiden van Borgworm** en bestaat uit Aineffe, Borlez, Celles, Les Waleffes en Viemme. Het is een landbouwgemeente in Waals Haspengouw, met akkers op het leemplateau en grote hoeves in elk dorp.",
      "De dorpen zijn klein en liggen dicht bij elkaar. Voor hun werk rijden de inwoners meestal naar **Borgworm, Hoei of Luik**. Er wordt vooral aan oude woningen verbouwd, af en toe komt er een nieuwbouw bij. De rit vanuit Aartselaar duurt ruim een uur.",
    ],
    bouw: {
      kop: "Hoeves die woningen worden",
      alineas: [
        "Veel hoeves in Faimes zijn **vierkantshoeves**: woonhuis, stallen en schuur rond een binnenkoer. Wie een stal of schuur tot woonruimte ombouwt, krijgt nieuwe vloeren, isolatie en veel pleisterwerk in grote ruimtes die nooit verwarmd werden.",
        "**Het woonhuis zelf** heeft dikke bakstenen muren, soms met een kelder onder een deel van het huis. Haalt u oude bepleistering of een vloer weg, dan komt er vocht vrij dat lang in de muur zat. Een meting bij de start toont of het om bouwvocht gaat of om vocht dat van onderuit opstijgt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een stal of schuur die woonruimte wordt**: 110 liter per dag voor een groot volume, tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht over de nieuwe vloer van een omgebouwde stal, zodat **randen en hoeken** even snel drogen als het midden. Met IP55 kan hij tegen een stoffige werf." },
      { key: "teddh30", waarom: "Brengt een ruimte die nooit verwarmd werd **boven 15 °C**, zodat de droger zijn capaciteit haalt. Reken op een aansluiting van 400 V." },
      { key: "ttk350", waarom: "Voor het woonhuis van de hoeve of een dorpswoning in renovatie: 70 liter per dag en bruikbaar tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Faimes: tot op de binnenkoer",
      alinea:
        "We rijden **via de E40 tot bij Borgworm** en dan naar het dorp, ruim een uur vanuit Aartselaar. Bij het reserveren kiest u een leverdatum. Het uur spreken we met u af, zodat iemand de technieker kan binnenlaten. Meld bij een hoeve of de bestelwagen de binnenkoer op kan. De technieker zet de toestellen per ruimte en richt de ventilatoren op de natste vloeren.",
    },
    afhalen: {
      kop: "Afhalen vanuit Faimes is zelden de moeite",
      alinea:
        "Een rit naar Aartselaar duurt **ruim een uur**, en voor een verbouwde schuur hebt u al snel meerdere toestellen nodig. Die passen niet allemaal in een personenwagen. Laat leveren: alles komt in één rit en wordt ter plaatse ingesteld.",
    },
    buren: ["borgworm", "donceel", "geer"],
    faq: [
      {
        q: "Wij bouwen een stal om tot woning. Waar begint de droging?",
        a: "Bij de nieuwe dekvloer, want daar zit het meeste water. Pas als die droog genoeg is, mag de vloerafwerking erop. Een grote droger met een radiaalventilator over de vloer werkt hier goed; in de winter komt er een kachel bij.",
      },
      {
        q: "Hoe weet ik of mijn oude muur bouwvocht of opstijgend vocht heeft?",
        a: "Door op verschillende hoogtes te meten. Bouwvocht zit verspreid over de muur en neemt af met een droger. Opstijgend vocht is onderaan het hoogst en blijft terugkomen. De technieker meet bij de start en zegt welk beeld hij ziet.",
      },
      {
        q: "Kunnen jullie op een hoeve leveren als de poort smal is?",
        a: "Meestal wel. De meeste toestellen zijn verrijdbaar, en de technieker kan ze een eind duwen. Zeg bij de reservatie hoe breed de poort is en hoe ver de werf van de straat ligt, dan plannen we de levering daarop.",
      },
      {
        q: "Leveren jullie ook in Celles en Viemme?",
        a: "Ja, alle vijf dorpen van Faimes vallen in ons leveringsgebied: Aineffe, Borlez, Celles, Les Waleffes en Viemme. In Wallonië leveren we op afspraak; de leverdatum kiest u bij de reservatie.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fexhe-le-haut-clocher",
    title: "Bouwdroger huren Fexhe-le-Haut-Clocher, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fexhe-le-Haut-Clocher? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fexhe-le-Haut-Clocher",
    kicker: "Luik · het dorp van de Vrede van Fexhe",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Fexhe-le-Haut-Clocher kent u misschien van **de Vrede van Fexhe** uit 1316, die de macht van de prins-bisschop van Luik beperkte. Vandaag is het een landelijke gemeente met de dorpen Freloux, Noville, Roloux en Voroux-Goreux.",
      "De gemeente ligt **tussen Borgworm en Luik**, niet ver van de luchthaven van Bierset. Die ligging trekt gezinnen die in de regio Luik werken, dus naast hoeves en dorpshuizen staan er ook nieuwe woningen. Vanuit Aartselaar bent u er met de wagen in ruim een uur.",
    ],
    bouw: {
      kop: "Tussen plateau en stadsrand",
      alineas: [
        "**In een nieuwe verkaveling** gaat het om chape, pleisterwerk en soms een kelder in aanbouw. Stond de bouwput of kelder een natte periode open, dan zit er extra water in vloer en muren. Een droger met voldoende capaciteit houdt de planning van de vloerder dan haalbaar.",
        "**In de oude dorpskernen** staan woningen en hoeves in baksteen, soms met een gelijkvloers dat lager ligt dan de straat. Wie daar een vloer vernieuwt of een muur uitbreekt, vindt vaak meer vocht dan verwacht. De technieker meet bij de plaatsing, zodat u weet waar u aan begint.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Voroux-Goreux of Fexhe**: met 70 liter per dag droogt hij een gelijkvloers met verse chape." },
      { key: "revolution", waarom: "Voor **een kelder in aanbouw** die koud en klam blijft: de adsorptiedroger neemt ook bij lage temperatuur vocht op en droogt via slangen." },
      { key: "ttv4500", waarom: "In een gelijkvloers dat lager ligt dan de straat brengt hij de lucht in beweging, zodat **de onderkant van de muren** mee droogt." },
      { key: "ttk170", waarom: "Voor een renovatie in een dorpshuis: compact, 0,75 kW en makkelijk naar boven te dragen." },
    ],
    levering: {
      kop: "Leveren in Fexhe: over de E40 richting Luik",
      alinea:
        "Fexhe ligt **dicht bij de E40, vlak voor Luik**, ruim een uur rijden vanuit Aartselaar. De leverdatum kiest u zelf bij de reservatie; het precieze uur spreken we met u af. Vertel bij een nieuwbouw **welke ruimtes al gechapeerd zijn**. De technieker zet daar eerst de droger en richt de ventilator op de natste vloer.",
    },
    afhalen: {
      kop: "Afhalen vanuit Fexhe: ruim een uur per rit",
      alinea:
        "Naar ons afhaalpunt in Aartselaar is het **ruim een uur rijden**, en terug evenveel. Een droger moet bovendien rechtop mee. Voor één klein toestel kan het, maar voor een pakket is leveren minder werk.",
    },
    buren: ["crisnee", "awans", "remicourt", "grace-hollogne"],
    faq: [
      {
        q: "Onze kelder in aanbouw stond weken open in de regen. Wat nu?",
        a: "Pomp eerst het staande water weg, dan pas drogen. In een koude, natte kelder werkt een adsorptiedroger beter dan een condensdroger, omdat hij ook bij lage temperatuur vocht opneemt. Meld bij de reservatie hoe groot de kelder is.",
      },
      {
        q: "Kunnen jullie vlak bij de luchthaven van Bierset leveren?",
        a: "Ja. Fexhe en de gemeenten rond de luchthaven vallen in ons leveringsgebied. U kiest een leverdatum bij de reservatie, en de technieker plaatst de toestellen en stelt ze ter plaatse in.",
      },
      {
        q: "Waarom droogt mijn chape trager dan de chapeur beloofde?",
        a: "Vaak is de ruimte te koud of te slecht verlucht, of is de chape dikker dan gepland. In stilstaande lucht raakt de laag boven de vloer verzadigd. Een droger met een ventilator ernaast voert dat vocht af, en de meting bij de start geeft u een vertrekpunt.",
      },
      {
        q: "Is een bouwdroger nodig in een nieuwbouw als het buiten droog weer is?",
        a: "Meestal wel. Ook bij droog weer zit er veel water in de vloer en muren van een nieuwbouw, en met de ramen dicht kan dat nergens heen. Open ramen helpen een beetje, maar een droger haalt het vocht er gerichter en sneller uit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "remicourt",
    title: "Bouwdroger huren Remicourt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Remicourt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Remicourt",
    kicker: "Luik · aan het spoor tussen Borgworm en Luik",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Remicourt ligt **ten oosten van Borgworm**, op de weg naar Luik. Door de gemeente lopen de E40 en **de spoorlijn Brussel-Luik**, met een station in Remicourt zelf. Ook Hodeige, Lamine, Momalle en Pousset horen erbij, dorpen op het leemplateau van Waals Haspengouw.",
      "Spoor en snelweg trekken pendelaars aan. Naast de oude dorpskernen met hun hoeves kwamen er **wijken met vrijstaande woningen**, en in de oudere straten bij het station worden huizen opgeknapt. Vanuit Aartselaar rijden we ruim een uur.",
    ],
    bouw: {
      kop: "Spoorwegdorp en verkaveling",
      alineas: [
        "**Rond het station** staan oudere rijwoningen en burgerhuizen in baksteen. Bij een renovatie stuit u er op muren zonder vochtkering en kelders die nooit helemaal droog waren. Een meting toont of het om bouwvocht gaat of om vocht van onderuit, dat een andere aanpak vraagt.",
        "**In de verkavelingen** gaat het om nieuwbouw en uitbreidingen, vaak met **vloerverwarming onder de chape**. Die chape moet droog zijn voor de verwarming opgestookt wordt en de vloerafwerking komt. Met een gerichte droging hoeft de vloerder minder lang op een goede meting te wachten.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor nieuwbouw met vloerverwarming**: 70 liter per dag, voldoende voor een volledig gelijkvloers tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Blaast **vlak over de chape**, zodat de luchtlaag boven de vloer niet verzadigd raakt en het vocht gelijkmatig uit de vloer komt." },
      { key: "ttk170", waarom: "Voor een renovatie in een rijwoning bij het station: compact genoeg voor een smalle trap en zuinig met 0,75 kW." },
      { key: "teddh20", waarom: "Brengt **een koude kelder onder een oude woning** boven 15 °C, waar de droger beter vocht opneemt. Deze kachel van 20 kW vraagt 400 V." },
    ],
    levering: {
      kop: "Leveren in Remicourt: langs de E40",
      alinea:
        "Remicourt ligt **aan de E40 tussen Borgworm en Luik**, ruim een uur rijden vanuit Aartselaar. Bij het boeken kiest u een leverdatum; het tijdstip spreken we met u af. De technieker plaatst de toestellen, meet het vocht in vloer en muren en **stelt alles in voor hij vertrekt**.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een lange rit",
      alinea:
        "Vanuit Remicourt bent u **ruim een uur onderweg** naar Aartselaar, en terug evenveel. Een droger moet rechtop vervoerd worden, dus voor een volledig pakket met ventilator is leveren de praktische keuze.",
    },
    buren: ["borgworm", "donceel", "fexhe-le-haut-clocher", "saint-georges-sur-meuse"],
    faq: [
      {
        q: "Mag de vloerverwarming aan om de chape sneller te drogen?",
        a: "Pas volgens het opstookprotocol van de installateur, en niet meteen na het gieten. Te vroeg en te warm stoken kan de chape doen scheuren. Een droger mag wel van bij het begin draaien: hij haalt vocht weg zonder de chape te belasten.",
      },
      {
        q: "Hoe droog ik de kelder van een oude woning bij het station?",
        a: "Meet eerst of het vocht van een lek, van bouwwerk of uit de grond komt. Bouwvocht en vocht na een lek haalt een droger eruit, in een koude kelder met een kachel erbij. Blijft het vocht terugkomen, dan is een droger alleen geen oplossing.",
      },
      {
        q: "Komen jullie ook in Momalle en Hodeige?",
        a: "Ja, Hodeige, Lamine, Momalle en Pousset horen bij Remicourt en vallen in ons leveringsgebied. Ligt het adres aan een smalle dorpsweg, meld dan waar de bestelwagen kan stoppen om uit te laden.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. We bekijken samen welk droogpakket bij uw woning in Remicourt past en wanneer we kunnen leveren.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "luik-stad",
    title: "Bouwdroger huren Luik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Luik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Luik",
    kicker: "Luik stad · waar Maas en Ourthe samenkomen",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Luik, in het Frans **Liège**, ligt in het dal van de Maas, op de plek waar de Ourthe in de Maas uitmondt. Tussen de rivierarmen ligt het eiland **Outremeuse**. Rond het centrum lopen de wijken steil omhoog: de Coteaux van de citadel met de trap van de Montagne de Bueren, Sainte-Walburge en Cointe.",
      "Deze pagina gaat over de stad zelf. U vindt er dichte bebouwing, smalle **hellende straten** en veel woningen van meer dan honderd jaar oud. Een droger moet hier het vocht aankunnen, maar hij moet ook de trap op en het huis in. Vanuit ons magazijn in Aartselaar rijden we ruim een uur naar Luik.",
    ],
    bouw: {
      kop: "Herenhuizen met souterrain, kelders bij het rivierpeil",
      alineas: [
        "Veel **negentiende-eeuwse herenhuizen** in het centrum en rond Guillemins hebben een souterrain: een halve verdieping onder straatniveau, met muren tegen de grond. Verbouwt u zo'n souterrain tot woonruimte, dan moet vers pleisterwerk drogen in een koele ruimte met weinig luchtverversing. Een condensdroger werkt daar traag. Met een **bouwkachel erbij** of met een adsorptiedroger gaat het vlotter.",
        "In Outremeuse en langs de kaaien liggen de kelders laag, dicht bij de rivier. Na hoog water of een lek zit het vocht vooral **onderaan in de muren**. De technieker kijkt bij de plaatsing of er nog water binnenkomt. Zolang dat gebeurt, haalt een droger alleen weg wat meteen weer aangevoerd wordt.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een souterrain onder een herenhuis**, koel en met weinig luchtverversing. Deze adsorptiedroger blijft werken in een koude ruimte, waar een condensdroger veel minder water opvangt." },
      { key: "ttk350", waarom: "Voor een verdieping in een opgedeeld herenhuis met **hoge plafonds**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³ met nieuw pleisterwerk." },
      { key: "ttk170", waarom: "Voor een appartement op de Coteaux of in Outremeuse: een **compact toestel** dat vlot een smalle trap op kan, met een capaciteit van 50 liter per dag." },
      { key: "teddh30", waarom: "**Voor een kelder bij de kaaien** die in de winter koud blijft. Deze kachel van 30 kW warmt de ruimte op, zodat de droger ernaast beter werkt. Hij vraagt een aansluiting op 400 V." },
    ],
    levering: {
      kop: "Leveren in Luik: over de E313, tot op de helling",
      alinea:
        "We rijden **over de E313 via Hasselt** en zijn buiten de spits ruim een uur onderweg. U kiest een leverdatum bij de reservatie; in Wallonië leveren we op afspraak. Ligt de woning in een steile straat of een smalle steeg op de Coteaux, **meld dat dan vooraf**. De technieker draagt het toestel het laatste stuk en zet het op zijn plaats.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur rijden",
      alinea:
        "Vanuit Luik rijdt u **ruim een uur** naar ons afhaalpunt in Aartselaar, en dezelfde weg terug. Voor één droger loont dat zelden. Bij een souterrain of een kelder aan de Maas kiest u beter voor levering, want daar bepalen het type toestel en de opstelling het resultaat.",
    },
    buren: ["herstal", "ans", "saint-nicolas", "seraing", "chaudfontaine"],
    faq: [
      {
        q: "Hoe krijgen jullie een droger in een huis aan de trap van de Montagne de Bueren of op de Coteaux?",
        a: "Waar de bestelwagen niet tot aan de deur kan, draagt de technieker het toestel het laatste stuk, met een steekwagen of met de hand. Beschrijf bij de reservatie hoe de woning bereikbaar is, met trappen of steegjes, dan houden we daar bij de planning rekening mee.",
      },
      {
        q: "Mijn souterrain wordt een studio. Welke droger past daar?",
        a: "Een souterrain is koel en krijgt weinig verse lucht. Een condensdroger vangt daar minder water op dan in een warme ruimte. Een adsorptiedroger of een condensdroger met een bouwkachel erbij werkt beter. Komt er nog vocht uit de grond door de muur, laat dat dan eerst oplossen.",
      },
      {
        q: "Werken jullie ook in Outremeuse, Chênée en Angleur?",
        a: "Ja. Outremeuse, Chênée en Angleur horen bij de stad Luik en vallen binnen ons leveringsgebied. Dicht bij de Ourthe en de Maas gaat het vaak om kelders. Vermeld bij de reservatie of er water gestaan heeft en hoe hoog, dan brengt de technieker de passende toestellen mee.",
      },
      {
        q: "Kan ik in het Luikse centrum laten leveren zonder parkeerplaats?",
        a: "Meestal wel. De bestelwagen staat kort stil terwijl de technieker uitlaadt, en voor één of twee toestellen duurt dat niet lang. Geldt er in uw straat een venstertijd of ligt de woning in een voetgangerszone, meld dat dan. We spreken het levermoment met u af.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Vermeld bij de reservatie ook wie de technieker ter plaatse ontvangt en hoe hij die persoon kan bereiken, zodat de levering in Luik vlot verloopt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ans",
    title: "Bouwdroger huren Ans, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ans? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ans",
    kicker: "Provincie Luik · op het plateau boven de stad",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Ans ligt op het plateau ten westen van Luik, waar de stad overgaat in het open land van Haspengouw. Bij **Loncin** komen de E40 en de E313 samen. Het fort van Loncin maakte deel uit van de fortengordel rond Luik. Ook Alleur en Xhendremael horen bij de gemeente.",
      "Ans was een **steenkoolgemeente**. De mijnen zijn al lang dicht, maar hun spoor ziet u nog in de lange rijen arbeiderswoningen. Daartussen liggen nieuwere verkavelingen. Vanuit ons magazijn in Aartselaar rijden we ruim een uur naar Ans.",
    ],
    bouw: {
      kop: "Arbeiderswoningen uit het mijnverleden, nieuwbouw op het plateau",
      alineas: [
        "Een **arbeiderswoning** in Ans is smal en heeft een kleine kelder of geen kelder. De muren zijn vaak in baksteen, zonder spouw. Bij een renovatie komt er nieuw pleisterwerk en soms een chape. Het volume is klein, dus de lucht raakt snel verzadigd. Een compacte droger in een gesloten kamer doet hier meer dan een groot toestel in een open huis.",
        "Bij nieuwbouw blijft een **kelder in aanbouw** na regen soms lang nat. Pomp eerst het staande water weg voor u begint te drogen. Ziet u een scheur in een muur waar vocht door binnenkomt, laat die dan eerst herstellen. De technieker bekijkt bij de plaatsing waar het vocht vandaan komt.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smalle arbeiderswoning**: compact, 50 liter per dag en geschikt voor ruimtes tot ongeveer 250 m³. Droog kamer per kamer met de deur dicht." },
      { key: "ttk350", waarom: "Voor nieuwbouw in Loncin of Alleur: 70 liter per dag, ruim voldoende voor een gelijkvloers waar net de chape gegoten is." },
      { key: "radiaal2250", waarom: "**Voor een kelder in aanbouw**: deze radiaalventilator blaast gericht over de natte vloer en in de hoeken, waar het water het langst blijft staan." },
      { key: "ttv4500", waarom: "In een diepe rijwoning zonder doorstroming verplaatst deze ventilator 4 500 m³ lucht per uur, zodat ook de **achterbouw meedroogt**." },
    ],
    levering: {
      kop: "Leveren in Ans: vlak bij het knooppunt van Loncin",
      alinea:
        "Ans ligt **naast het knooppunt van Loncin**. Over de E313 zijn we er buiten de spits in ruim een uur. U kiest een leverdatum bij de reservatie, en het precieze levermoment spreken we met u af. De technieker plaatst het toestel, stelt het in en **meet het vocht bij de start**.",
    },
    afhalen: {
      kop: "Afhalen: rechtdoor over de E313",
      alinea:
        "Aartselaar ligt **ruim een uur** verder langs dezelfde snelweg. Moet u toch richting Antwerpen, dan kunt u een toestel meenemen. Vervoer een droger altijd rechtop. Vraagt uw renovatie meer dan één toestel, dan is **levering eenvoudiger**.",
    },
    buren: ["luik-stad", "saint-nicolas", "awans", "juprelle", "grace-hollogne"],
    faq: [
      {
        q: "Mijn muur heeft een scheur door verzakking. Helpt een bouwdroger?",
        a: "Een droger haalt vocht uit de muur en de lucht, maar zolang er water door de scheur binnenkomt, blijft het terugkomen. Laat de scheur eerst herstellen of afdichten. Daarna droogt de muur met een toestel sneller, en de technieker kan nagaan of het vocht afneemt.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een arbeiderswoning in Ans?",
        a: "Voor een smalle rijwoning volstaat vaak één compacte droger. U verplaatst hem van kamer naar kamer of laat hem in de grootste ruimte staan met de deuren dicht. Komt er op het gelijkvloers ook een nieuwe chape, dan is een tweede toestel of een ventilator nuttig.",
      },
      {
        q: "Leveren jullie ook in Alleur en Xhendremael?",
        a: "Ja, Alleur en Xhendremael zijn deelgemeenten van Ans en vallen binnen ons leveringsgebied. In Xhendremael gaat het eerder om landelijke woningen en hoeves. Vermeld daar hoe de toegang is, zodat de bestelwagen niet vastloopt op een smalle veldweg.",
      },
      {
        q: "Mijn bouwput in Ans staat na elke bui weer vol. Wat doe ik eerst?",
        a: "Pomp eerst het staande water weg. Een droger is bedoeld voor het vocht dat in de vloer en de wanden achterblijft, niet voor een plas. Daarna haalt een droger, samen met een radiaalventilator die over de vloer blaast, dat restvocht eruit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "awans",
    title: "Bouwdroger huren Awans, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Awans? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Awans",
    kicker: "Provincie Luik · aan de rand van Haspengouw",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Awans ligt ten westen van Luik, **aan de rand van Haspengouw**. Voorbij de bebouwing van Ans begint hier het open land, met akkers en dorpen als Othée, Hognoul, Fooz en Villers-l'Évêque. De E40 loopt dwars door de gemeente.",
      "De gemeente is landelijk, maar ze groeit. De ligging dicht bij Luik en de luchthaven trekt nieuwbouw aan, en tegelijk worden **oude hoeves en schuren** omgebouwd tot woningen. Elk van die werven vraagt een eigen aanpak. Vanuit Aartselaar rijden we ruim een uur naar Awans.",
    ],
    bouw: {
      kop: "Hoeves in baksteen en nieuwbouw in de dorpen",
      alineas: [
        "Een **Haspengouwse hoeve** heeft dikke bakstenen muren, vaak zonder isolatie. Verbouwt u een schuur of stal tot woning, dan komen er nieuw pleisterwerk en een nieuwe vloer in een groot, hoog volume. Zo'n ruimte droogt alleen goed met voldoende capaciteit en met **luchtbeweging tot onder de nok**.",
        "Bij nieuwbouw bepaalt de chape van het gelijkvloers de planning. Ze moet droog genoeg zijn voor de vloerder begint, en dat beslist een meting, niet de kalender. Een kelder of kruipruimte die na regen nat blijft, **pakt u apart aan**, met een ventilator die over de vloer blaast.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur die woning wordt**: 110 liter per dag en geschikt voor ruimtes tot ongeveer 600 m³, ook met veel nieuw pleisterwerk." },
      { key: "ttv4500", waarom: "In een verbouwde stal blijft vochtige lucht onder de nok of tegen de vloer hangen. Deze ventilator **houdt het hele volume in beweging**." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning in Hognoul of Fooz: 70 liter per dag, voor een gelijkvloers met verse chape tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "**Voor een hoeve zonder verwarming** in de winter. Deze bouwkachel van 30 kW brengt de ruimte op temperatuur, zodat de droger beter werkt. Voorzie een aansluiting op krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Awans: langs de E40 en de veldwegen",
      alinea:
        "Awans ligt **aan de E40, vlak bij het knooppunt van Loncin**, op ruim een uur rijden van Aartselaar. Ligt de hoeve aan een smalle veldweg of achter een poort, vermeld dan de toegang. U kiest een leverdatum en we spreken het uur met u af. De technieker zet de toestellen op hun plaats en **noteert de eerste meting**.",
    },
    afhalen: {
      kop: "Afhalen: ruim een uur naar Aartselaar",
      alinea:
        "Hebt u een bestelwagen en moet u toch in de buurt van Antwerpen zijn, dan kunt u afhalen. Voor een verbouwde schuur met **twee of drie toestellen en een ventilator** is levering eenvoudiger. De technieker kijkt dan meteen naar de opstelling.",
    },
    buren: ["ans", "juprelle", "grace-hollogne"],
    faq: [
      {
        q: "Ik verbouw een schuur in Othée tot woning. Hoe pak ik het drogen aan?",
        a: "Een schuur is hoog, dus het volume is groter dan de vloeroppervlakte doet vermoeden. Meestal combineren we een grote droger met een ventilator die de lucht in beweging houdt. Geef lengte, breedte en hoogte door bij de reservatie; de technieker controleert de opstelling ter plaatse.",
      },
      {
        q: "Kan ik in de winter drogen in een hoeve van Awans zonder verwarming?",
        a: "Een condensdroger heeft boven ongeveer 15 °C nodig om goed te werken. In een koude hoeve zetten we er daarom een elektrische bouwkachel naast, die de ruimte eerst opwarmt. Een adsorptiedroger is een alternatief, want die werkt ook in koude ruimtes.",
      },
      {
        q: "Hoe weet ik of mijn chape droog genoeg is voor de vloerder?",
        a: "Dat bepaalt een vochtmeting, niet het aantal dagen. Uw vloerder legt de grenswaarde voor zijn materiaal vast. Laat het restvocht meten voor hij begint, zodat u een concreet cijfer kunt doorgeven in plaats van te gokken.",
      },
      {
        q: "Hebben dikke hoevemuren meer tijd nodig om te drogen?",
        a: "Ja. Een dikke muur in oude baksteen houdt veel vocht vast en geeft het traag af. Pleisterwerk op zo'n muur lijkt aan de oppervlakte snel droog, terwijl de muur erachter langer nat blijft. Een meting in de diepte zegt meer dan wat u aan het oppervlak ziet.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "grace-hollogne",
    title: "Bouwdroger huren Grâce-Hollogne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Grâce-Hollogne? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Grâce-Hollogne",
    kicker: "Provincie Luik · de gemeente van de luchthaven",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "In Grâce-Hollogne ligt **Liège Airport**, de luchthaven van Bierset, die vooral bekend is als vrachtluchthaven. Rond het terrein liggen logistieke zones en bedrijfsgebouwen. Daarachter liggen de woonkernen Hollogne-aux-Pierres, Grâce-Berleur, Velroux en Horion-Hozémont.",
      "De kernen aan de kant van Luik horen bij de **oude steenkoolstreek**, met dichte bebouwing en arbeiderswoningen. Velroux en Horion-Hozémont zijn landelijker. Een aannemer werkt hier de ene week in een rijwoning en de volgende in een loods of hoeve. Vanuit Aartselaar rijden we ruim een uur naar Grâce-Hollogne.",
    ],
    bouw: {
      kop: "Rijwoningen bij de stad, loodsen bij de luchthaven",
      alineas: [
        "In Grâce-Berleur en Hollogne staan rijen oudere woningen uit de mijntijd, met **bakstenen muren zonder spouw** en kleine kelders. Na een lek of bij een renovatie met nieuw pleisterwerk gaat het om een klein volume. Een compacte droger in een gesloten ruimte doet daar het meeste werk.",
        "Bij de luchthaven gaat het om bedrijfsgebouwen: een nieuwe **industriële vloer**, kantoren die ingericht worden of een technische ruimte na waterschade. Daar telt de capaciteit per kubieke meter. De technieker rekent het volume na voor hij het aantal toestellen bevestigt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een loods of kantoorruimte bij Bierset**: 110 liter per dag en geschikt voor ruimtes tot ongeveer 600 m³ met een verse vloer." },
      { key: "ttv4500", waarom: "Boven een grote betonvloer blijft de lucht vlak boven het oppervlak verzadigd. Deze ventilator **houdt ze in beweging**, zodat de vloer gelijkmatiger droogt." },
      { key: "ttk170", waarom: "Voor een rijwoning in Grâce of Hollogne: compact genoeg voor een smalle gang en met 0,75 kW een **zuinig toestel**." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning in Velroux of Horion-Hozémont: 70 liter per dag, voldoende voor een gelijkvloers met chape." },
    ],
    levering: {
      kop: "Leveren in Grâce-Hollogne: bij de luchthaven en in de dorpen",
      alinea:
        "We rijden **over de E313 en dan richting de luchthaven**, ruim een uur buiten de spits. Op een bedrijfsterrein met toegangscontrole geeft u best vooraf **de naam van een contactpersoon** door, zodat de technieker niet aan de slagboom blijft staan. De leverdatum kiest u bij de reservatie, het uur spreken we af.",
    },
    afhalen: {
      kop: "Afhalen kan, maar loont zelden",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. Voor één droger kan dat, met een wagen waarin hij rechtop past. Voor een bedrijfsruimte met meerdere toestellen raden we levering aan, omdat de opstelling daar zwaarder doorweegt dan het toestel zelf.",
    },
    buren: ["ans", "awans", "saint-nicolas", "flemalle"],
    faq: [
      {
        q: "Leveren jullie ook op een bedrijfsterrein bij Liège Airport?",
        a: "Ja. Geef bij de reservatie het adres van het gebouw, de toegang en een contactpersoon ter plaatse door. Op terreinen met een slagboom of badgecontrole spreken we vooraf af wie de technieker binnenlaat, zodat de levering op de afgesproken dag vlot verloopt.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een nieuwe betonvloer in een loods?",
        a: "Dat hangt af van het volume van de ruimte, de dikte van de vloer en of de ruimte afgesloten kan worden. Een loods waarvan de poorten openstaan, droogt slecht. Meestal combineren we grote drogers met ventilatoren; de technieker rekent het aantal ter plaatse na.",
      },
      {
        q: "Werken jullie ook in Velroux en Horion-Hozémont?",
        a: "Ja, die deelgemeenten vallen binnen ons leveringsgebied. Daar gaat het vaker om hoeves en nieuwbouw dan om rijwoningen. Beschrijf bij een afgelegen woning hoe de toegang is, zodat de technieker de juiste route kiest.",
      },
      {
        q: "Kan een droger 's nachts doordraaien in een kantoor?",
        a: "Ja, en dat is ook de bedoeling. Een droger werkt continu. Zet u hem 's nachts uit, dan neemt de lucht opnieuw vocht op uit de muren en de vloer. Houd de ruimte gesloten en spreek af dat niemand de droger uitschakelt bij het afsluiten van het gebouw.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "saint-nicolas",
    title: "Bouwdroger huren Saint-Nicolas, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Saint-Nicolas? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Saint-Nicolas",
    kicker: "Provincie Luik · dicht bebouwd tegen de stad",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Saint-Nicolas grenst aan de westkant van Luik, tussen Ans op het plateau en de Maas in het dal. De gemeente is klein van oppervlakte en **dicht bebouwd**. Ze bestaat uit Saint-Nicolas, Montegnée en Tilleur.",
      "Een groot deel van de woningen dateert uit **de tijd van de steenkoolmijnen**: straat na straat arbeiderswoningen op de helling, dicht tegen elkaar en vaak met een kleine koer. Vanuit Aartselaar rijden we ruim een uur naar Saint-Nicolas.",
    ],
    bouw: {
      kop: "Arbeiderswoningen op de helling, muren tegen de grond",
      alineas: [
        "Op de helling naar de Maas staan veel huizen deels tegen de grond: de achtergevel of de kelder ligt lager dan de straat. Daar dringt **vocht van buitenaf** door de muur, en dat merkt u aan een kelder of achterkeuken die niet droog raakt. Een droger helpt pas als dat water niet blijft aankomen.",
        "Bij de **renovatie van een arbeiderswoning** werkt u in smalle ruimtes, met een steile trap en weinig volume. Een compact toestel dat u per kamer verplaatst, doet daar meer dan een groot. Loopt er een scheur door een muur, laat die dan eerst dichten voor u begint te drogen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een arbeiderswoning met een steile trap**: compact en aan te sluiten op een standaard stopcontact. U verplaatst hem zonder moeite van kamer naar kamer." },
      { key: "teddh30", waarom: "Voor een kelder of achterkeuken **tegen de helling** die het hele jaar koud blijft. Deze kachel van 30 kW op 400 V warmt de ruimte op, zodat de condensdroger beter werkt." },
      { key: "revolution", waarom: "**Voor een kelder onder straatniveau** die koel en vochtig blijft. Deze adsorptiedroger werkt ook in koude ruimtes en droogt via slangen." },
      { key: "ttk350", waarom: "Voor een volledige renovatie met nieuw pleisterwerk op twee verdiepingen: 70 liter per dag, en u verplaatst hem verdieping per verdieping." },
    ],
    levering: {
      kop: "Leveren in Saint-Nicolas: in smalle straten op de helling",
      alinea:
        "De straten in Saint-Nicolas en Montegnée zijn **smal en hellend**, en parkeren is er niet altijd eenvoudig. Meld bij de reservatie of de bestelwagen voor de deur kan; anders draagt de technieker het toestel het laatste stuk. U kiest een leverdatum, het uur leggen we samen vast. Het toestel draait pas na **een eerste meting**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, over de E313",
      alinea:
        "Naar Aartselaar is het **ruim een uur rijden**, en hetzelfde terug. Eén compacte droger past in een gewone wagen, als u hem rechtop vervoert. Voor een kelder die niet droog raakt, is levering de betere keuze: de technieker kijkt dan meteen waar het vocht vandaan komt.",
    },
    buren: ["luik-stad", "ans", "grace-hollogne", "seraing"],
    faq: [
      {
        q: "Mijn kelder tegen de helling wordt nooit droog. Lost een bouwdroger dat op?",
        a: "Niet zolang het water van buitenaf door de muur blijft komen. Dan haalt de droger vocht weg dat meteen opnieuw aangevoerd wordt. De technieker gaat eerst na of de muur van buitenaf nat wordt. Is dat zo, dan moet de buitenkant aangepakt worden voor drogen zin heeft.",
      },
      {
        q: "Past een droger door de smalle gang van een arbeiderswoning?",
        a: "De compacte droger gaat door een gewone binnendeur en kan een steile trap op. Voor een groter toestel is meer ruimte nodig. Vermeld een smalle gang of trap bij de reservatie, dan kiezen we een toestel dat erdoor past.",
      },
      {
        q: "Leveren jullie ook in Montegnée en Tilleur?",
        a: "Ja, beide horen bij Saint-Nicolas en vallen binnen ons leveringsgebied. Tilleur ligt lager, dichter bij de Maas, en daar gaat het vaker om kelders. In Montegnée staan meer rijwoningen op de helling, en daar is renovatie de meest voorkomende reden.",
      },
      {
        q: "Hoe lang duurt het drogen van nieuw pleisterwerk in een kleine woning?",
        a: "Dat hangt af van de dikte van de laag, de temperatuur en de luchtvochtigheid. In een koude woning of met dikkere lagen duurt het langer. Wanneer u kunt schilderen, beslist een vochtmeting, niet de kalender.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "flemalle",
    title: "Bouwdroger huren Flémalle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Flémalle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Flémalle",
    kicker: "Provincie Luik · aan de Maas stroomopwaarts",
    rit: { afstand: "circa 130 km", tijd: "ruim een uur" },
    intro: [
      "Flémalle ligt **aan beide oevers van de Maas**, stroomopwaarts van Luik. Tot de gemeente horen Flémalle-Grande, Flémalle-Haute, Ivoz-Ramet, Mons-lez-Liège, Les Awirs, Chokier en Gleixhe. Vanaf de rivier loopt het terrein steil op naar het plateau.",
      "Het Maasdal was lange tijd **staalland**, en dat ziet u nog. Onder aan de helling staan rijen arbeiderswoningen en oude bedrijfsgebouwen. Hoger op de helling en op het plateau vindt u meer vrijstaande huizen en nieuwbouw. Vanuit Aartselaar rijden we ruim een uur naar Flémalle.",
    ],
    bouw: {
      kop: "Huizen bij de rivier, woningen op de helling",
      alineas: [
        "Langs de Maas liggen de woningen laag. Na een natte periode, hoog water of een lek blijft **de onderste laag van de muur** lang nat. De technieker gaat eerst na of er nog water binnenkomt. Zolang dat zo is, pakt u best eerst de oorzaak aan.",
        "Op de helling gaat het eerder om renovatie en nieuwbouw. Een woning die half in de helling staat, heeft **een achtergevel tegen de grond**, en het gelijkvloers zit aan één kant onder het maaiveld. Vers pleisterwerk tegen zo'n koude muur droogt traag. In de winter maakt een bouwkachel naast de droger het verschil.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kelder of benedenverdieping bij de Maas** na een lek of hoog water: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Voor een natte keldervloer: deze radiaalventilator blaast **gericht over de vloer en in de hoeken**, waar het water het langst blijft liggen." },
      { key: "ttk350", waarom: "Voor een renovatie op de helling in Ivoz-Ramet of Mons-lez-Liège: 70 liter per dag, voor een gelijkvloers met nieuw pleisterwerk." },
      { key: "teddh30", waarom: "**Voor een ruimte tegen de helling** die koud blijft. Deze elektrische bouwkachel van 30 kW brengt ze op temperatuur, zodat de droger beter rendeert. Hij werkt op krachtstroom." },
    ],
    levering: {
      kop: "Leveren in Flémalle: langs de Maas of de helling op",
      alinea:
        "We rijden **via de E313 en Luik**, ruim een uur buiten de spits. Sommige straten op de helling zijn steil en smal; vermeld dat bij de reservatie. U kiest een leverdatum, het uur spreken we met u af. Gaat het om een kelder na wateroverlast, zeg dan **hoe hoog het water stond**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: zelden de moeite vanuit Flémalle",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden** van Flémalle. Alleen wie toch naar de Antwerpse regio moet, wint er iets bij. Voor een natte kelder is levering de betere keuze, want dan stelt de technieker meteen de juiste combinatie van droger en ventilator op.",
    },
    buren: ["seraing", "grace-hollogne", "engis", "neupre", "saint-georges-sur-meuse"],
    faq: [
      {
        q: "Mijn kelder bij de Maas stond onder water. Wanneer begin ik met drogen?",
        a: "Zodra het staande water en het slib weg zijn. Een droger haalt het vocht uit vloer en muren, niet het water dat nog op de grond staat. Vermeld bij de reservatie hoe hoog het water kwam, dan brengt de technieker ook een ventilator mee.",
      },
      {
        q: "Werken jullie op de helling in Les Awirs en Chokier?",
        a: "Ja, we leveren in heel Flémalle, ook in de deelgemeenten hoger op de helling. Daar zijn de straten soms smal en steil. Geef bij de reservatie door of de bestelwagen voor de deur kan, dan plannen we de levering daarop.",
      },
      {
        q: "Waarom droogt pleisterwerk tegen een muur in de helling zo traag?",
        a: "Die muur staat aan de andere kant tegen vochtige grond en blijft koud. Een koude muur droogt trager, en een condensdroger werkt onder ongeveer 15 °C minder goed. Met een bouwkachel erbij en de deuren dicht gaat het merkbaar sneller.",
      },
      {
        q: "Kan ik een oude bedrijfsruimte langs de Maas laten drogen?",
        a: "Ja. Bij een groot volume rekent de technieker eerst het aantal kubieke meter na en kijkt hij of de ruimte afgesloten kan worden. Een hal met open poorten droogt slecht. Meestal komt er dan een combinatie van grote drogers en ventilatoren.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "seraing",
    title: "Bouwdroger huren Seraing, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Seraing? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Seraing",
    kicker: "Provincie Luik · de staalstad aan de Maas",
    rit: { afstand: "circa 130 km", tijd: "ruim een uur" },
    intro: [
      "Seraing is **de stad van Cockerill**. In de negentiende eeuw vestigde John Cockerill zich in het kasteel van Seraing, de vroegere zomerresidentie van de prins-bisschoppen van Luik. Rond zijn fabrieken groeide een grote staalindustrie, die het beeld van de stad nog altijd bepaalt.",
      "De gemeente loopt van de Maas tot het plateau. Beneden liggen Ougrée, Jemeppe en Seraing-centrum, met dichte rijen arbeiderswoningen. Boven ligt **Boncelles**, met ruimere woonwijken. Aan het water ligt Val-Saint-Lambert, bekend om zijn kristal. Vanuit Aartselaar rijden we ruim een uur naar Seraing.",
    ],
    bouw: {
      kop: "Arbeiderswoningen in het dal, nieuwbouw op het plateau",
      alineas: [
        "In het Maasdal staan de rijwoningen van de staalarbeiders dicht op elkaar, met smalle gevels en bakstenen muren zonder spouw. Bij een renovatie komen er nieuw pleisterwerk en vaak een nieuwe vloer, en in het kleine volume raakt de lucht snel verzadigd. **Droog kamer per kamer** met de deur dicht; dat werkt hier beter dan het hele huis tegelijk.",
        "Op het plateau van Boncelles gaat het meer om nieuwbouw en grotere woningen, met chape en pleisterwerk die droog moeten zijn voor de afwerking. Tussen dal en plateau staan **woningen tegen de helling**. Hun kelder of achterkamer zit deels onder de grond en blijft in de winter koud.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een rijwoning in Ougrée of Jemeppe**: compact, makkelijk de trap op en met 0,75 kW zuinig in verbruik. U verplaatst hem van kamer naar kamer." },
      { key: "ttk350", waarom: "Voor een ruimere woning op het plateau van Boncelles: 70 liter per dag, zodat chape en pleisterwerk samen kunnen drogen." },
      { key: "ttv4500", waarom: "In een diepe rijwoning met een smalle gang raakt de achterbouw moeilijk droog. Deze ventilator **duwt de droge lucht door het hele huis**." },
      { key: "revolution", waarom: "**Voor een kelder tegen de helling** die koud en vochtig blijft. Deze adsorptiedroger blijft werken waar een condensdroger door de kou weinig water opvangt." },
    ],
    levering: {
      kop: "Leveren in Seraing: in het dal en op het plateau",
      alinea:
        "We rijden **over de E313 en de ring rond Luik**, ruim een uur buiten de spits. Beneden in het dal zijn de straten smal en vaak vol geparkeerd, boven in Boncelles is er meer ruimte. U kiest een leverdatum bij de reservatie en we maken een afspraak. De technieker **meet het vocht bij de start**, zodat u later kunt vergelijken.",
    },
    afhalen: {
      kop: "Afhalen loont vanuit Seraing zelden",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden**, dus heen en terug kost u al snel een halve werkdag. Moet u toch richting Antwerpen, dan kunt u één toestel meenemen en het rechtop vervoeren. Voor meer toestellen is levering eenvoudiger.",
    },
    buren: ["luik-stad", "flemalle", "neupre", "saint-nicolas"],
    faq: [
      {
        q: "Hoeveel drogers heb ik nodig voor een arbeiderswoning in het dal?",
        a: "Meestal één compacte droger, aangevuld met een ventilator als het huis diep en smal is. Bij een volledige renovatie met nieuw pleisterwerk op alle verdiepingen kan een tweede toestel de droogtijd inkorten. De technieker bekijkt het volume ter plaatse.",
      },
      {
        q: "Leveren jullie ook in Boncelles en Val-Saint-Lambert?",
        a: "Ja, Boncelles en Val-Saint-Lambert vallen binnen ons leveringsgebied in Seraing. In Boncelles gaat het vaker om nieuwbouw, in Val-Saint-Lambert om woningen dichter bij de Maas. Vermeld bij de reservatie of het om een kelder of om een nieuwe vloer gaat.",
      },
      {
        q: "Werkt een gewone droger in een koude kelder tegen de helling?",
        a: "Minder goed. Onder ongeveer 15 °C vangt een condensdroger merkbaar minder water op. Een adsorptiedroger blijft wel werken in de kou. Een andere oplossing is een bouwkachel die de kelder eerst opwarmt, met de condensdroger ernaast.",
      },
      {
        q: "Kan ik u ook in het Frans contacteren?",
        a: "Ja. Stel uw vragen in het Frans gerust per mail of telefoon. Geef bij de reservatie ook door hoe de woning bereikbaar is en wie er bij de levering aanwezig is, zodat de technieker in Seraing meteen aan de slag kan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "juprelle",
    title: "Bouwdroger huren Juprelle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Juprelle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Juprelle",
    kicker: "Provincie Luik · landelijk Haspengouw boven Luik",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Juprelle ligt ten noorden van Luik, in het **Luikse deel van Haspengouw**. Het is een landelijke gemeente met akkers en dorpen als Slins, Fexhe-Slins, Lantin, Paifve, Wihogne, Voroux-lez-Liers en Villers-Saint-Siméon.",
      "Wie in Juprelle bouwt of verbouwt, werkt vaak in **een oude hoeve** of aan een nieuwe woning aan de rand van een dorp. De nabijheid van Luik en de E313 trekt nieuwe bewoners aan, maar het karakter blijft landelijk. Vanuit Aartselaar rijden we ruim een uur naar Juprelle.",
    ],
    bouw: {
      kop: "Gesloten hoeves en nieuwbouw aan de dorpsrand",
      alineas: [
        "Een **Haspengouwse vierkantshoeve** heeft dikke bakstenen muren en schuren met een hoog dak. Bouwt u een deel om tot woning, dan komen er nieuw pleisterwerk, een nieuwe vloer en vaak vloerverwarming in een groot volume. Dat vraagt meer droogcapaciteit dan een gewone woning, en lucht die tot onder het dak in beweging blijft.",
        "Bij nieuwbouw blijft een kelder of bouwput na regen soms lang nat. Pomp het water weg voor u begint te drogen. Daarna moet **de chape nog drogen** voor de vloerder komt, en of ze daar klaar voor is, bepaalt een vochtmeting.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een vierkantshoeve in verbouwing**: 110 liter per dag en geschikt voor ruimtes tot ongeveer 600 m³, voor hoge schuren met veel nieuw pleisterwerk." },
      { key: "ttv4500", waarom: "Onder een hoog hoevedak blijft vochtige lucht hangen. Deze ventilator van 4 500 m³/u **zet ze in beweging**, zodat muren en vloer gelijkmatig drogen." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning in Slins of Lantin: 70 liter per dag bij een vermogen van 1,1 kW, voor een gelijkvloers met verse chape." },
      { key: "radiaal2250", waarom: "**Voor een kelder die na regen nat bleef**: deze radiaalventilator blaast gericht over de vloer en tot in de hoeken." },
    ],
    levering: {
      kop: "Leveren in Juprelle: vlak bij de E313",
      alinea:
        "Juprelle ligt **vlak bij de E313**, op ruim een uur rijden van ons magazijn in Aartselaar. Ligt de hoeve achter een poort of aan een smalle landweg, vermeld dan de toegang bij de reservatie. U kiest een leverdatum en we spreken het uur af. De technieker plaatst de toestellen, stelt ze in en **meet het vocht**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur over de E313",
      alinea:
        "Vanuit Juprelle rijdt u **over de E313** naar Aartselaar. In een bestelwagen kunt u twee toestellen meenemen. Voor een hoeve met meerdere ruimtes en een ventilator raden we levering aan, zodat de opstelling meteen klopt.",
    },
    buren: ["ans", "awans", "herstal", "oupeye"],
    faq: [
      {
        q: "Hoe droog ik een verbouwde schuur met een hoog dak?",
        a: "Een hoge schuur bevat veel meer lucht dan de vloeroppervlakte doet vermoeden. Een grote droger samen met een ventilator die de lucht onder het dak in beweging houdt, werkt het best. Vermeld de afmetingen bij de reservatie; de technieker bekijkt de opstelling ter plaatse.",
      },
      {
        q: "Mag de chape boven vloerverwarming sneller gedroogd worden?",
        a: "De chape moet eerst uitharden, daarna volgt het opstookprotocol van de installateur. Een bouwdroger haalt intussen het vocht uit de lucht, zodat de chape het kan afgeven. Volg het schema van uw installateur en laat het restvocht meten voor de vloerder begint.",
      },
      {
        q: "Leveren jullie in alle dorpen van Juprelle, ook Paifve en Wihogne?",
        a: "Ja, we leveren in elk dorp van Juprelle. In de kleinere kernen liggen sommige hoeves aan smalle landwegen. Beschrijf bij de reservatie hoe u de hoeve bereikt, dan plannen we de route en het voertuig daarop.",
      },
      {
        q: "Waarom staat er na een regenbui water in mijn bouwput?",
        a: "Water in een bouwput of tegen een kelderwand zakt maar traag weg in de grond. Pomp het eerst weg, want een droger is niet gemaakt voor plassen. Daarna haalt een droger met een ventilator het vocht uit de vloer en de wanden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "herstal",
    title: "Bouwdroger huren Herstal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Herstal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Herstal",
    kicker: "Luik · tussen de Maas en het Albertkanaal",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Herstal ligt **net stroomafwaarts van Luik**, tussen de Maas en het **Albertkanaal**. De stad groeide rond haar industrie: FN Herstal maakt hier al meer dan een eeuw wapens. Vanuit Aartselaar bent u er met de bestelwagen in ruim een uur.",
      "Onderaan, dicht bij het water, staan **de oudere stadswijken**. Hoger op de helling liggen **Vottem, Milmort en Liers**, deelgemeenten met meer recente woonwijken en verkavelingen.",
    ],
    bouw: {
      kop: "Arbeiderswoningen en kelders bij het water",
      alineas: [
        "Rond het centrum staan **rijen smalle arbeiderswoningen** met een kelder onder de voorkamer. Bij een renovatie gaat de oude pleister er vaak in één keer af en komt er nieuw **pleisterwerk** op alle muren. Zo'n kleine woning krijgt dan op korte tijd veel water binnen.",
        "Dicht bij de Maas en het kanaal staat **het grondwater hoger**. Een kelder voelt daar koel en klam aan, ook zonder lek. Komt het water uit de grond, dan lost een droger dat niet blijvend op. **De technieker doet bij de plaatsing een vochtmeting** en zegt u of het om bouwvocht gaat.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor één kamer of een badkamer** in een smalle rijwoning: compact, 50 liter per dag en makkelijk naar boven te dragen." },
      { key: "ttk350", waarom: "Krijgt **de hele woning nieuw pleisterwerk**, dan haalt deze droger 70 liter per dag weg, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "**Voor een koude kelder bij de Maas.** Deze adsorptiedroger blijft vocht opnemen waar een condensdroger te weinig rendeert." },
      { key: "ttv4500", waarom: "In een diepe rijwoning staat de lucht achteraan stil. De ventilator brengt ze in beweging, zodat **ook de achterkamer droogt**." },
    ],
    levering: {
      kop: "Leveren in Herstal",
      alinea:
        "Via de E313 zijn we in **ruim een uur** in Herstal. U kiest bij de reservatie een leverdatum; in Wallonië leveren we **op afspraak**. In de oude wijken zijn de straten smal en soms steil. Meld vooraf of er voor de deur geparkeerd kan worden. De technieker zet de toestellen per verdieping op hun plaats.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Ons afhaalpunt ligt ruim een uur rijden van Herstal. Heen en terug, twee keer, kost dat **een flink deel van de dag**. Dat loont alleen als u toch in de buurt van Antwerpen moet zijn. Bij levering doet de technieker meteen een vochtmeting.",
    },
    buren: ["luik-stad", "oupeye", "juprelle"],
    faq: [
      {
        q: "Mijn kelder in Herstal blijft vochtig. Komt dat door de Maas?",
        a: "Dat is mogelijk. In de lage wijken staat het grondwater dicht onder de vloer, en een kelder die altijd klam is, droogt met een droger niet blijvend op. Bouwvocht na een renovatie halen we wel weg. De technieker meet bij de plaatsing om welk vocht het gaat.",
      },
      {
        q: "Hoeveel drogers heb ik nodig in een rijwoning die volledig opnieuw gepleisterd is?",
        a: "Reken meestal op één droger per verdieping, met de deuren naar de trap dicht. Een smalle rijwoning heeft weinig volume, maar nieuw pleisterwerk op alle muren brengt veel water binnen. Een ventilator erbij versnelt het drogen.",
      },
      {
        q: "Leveren jullie ook in Vottem, Milmort en Liers?",
        a: "Ja, in alle deelgemeenten van Herstal. Hoger op de helling gaat het vaker om nieuwbouw in een verkaveling, met een chape die moet drogen voor de vloer erop komt. Geef het adres en de toegang door bij de reservatie.",
      },
      {
        q: "Kan een bouwdroger draaien op de elektrische installatie van een oude woning?",
        a: "De condensdrogers en ventilatoren werken op een standaard stopcontact van 230 volt. Is de installatie oud, verdeel de toestellen dan over verschillende kringen. Alleen de bouwkachels vragen een aansluiting op 400 volt, en die bespreken we vooraf met u.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oupeye",
    title: "Bouwdroger huren Oupeye, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oupeye? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oupeye",
    kicker: "Luik · Basse-Meuse, van de Maas tot het plateau",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Oupeye ligt in **de Basse-Meuse**, ten noorden van Luik. De gemeente loopt **van de Maas tot op het plateau** richting Haspengouw, met het Albertkanaal en zijn bedrijventerreinen ertussen. Wij rijden er in ruim een uur naartoe.",
      "Oupeye telt zeven dorpen. **Hermalle-sous-Argenteau, Haccourt en Vivegnis** liggen in de vallei. **Hermée, Heure-le-Romain en Houtain-Saint-Siméon** liggen op het plateau, en Oupeye zelf ligt ertussen.",
    ],
    bouw: {
      kop: "Oude dorpshuizen in de vallei, nieuwbouw op het plateau",
      alineas: [
        "In de dorpen langs de Maas staan **oudere huizen in baksteen en natuursteen**, vaak zonder vochtkering in de muur. Na een nieuwe vloer of nieuw pleisterwerk drogen ze **trager dan een nieuwbouw**. Dikke muren geven hun vocht langzaam af, en het gelijkvloers blijft er koel.",
        "Op het plateau rond Hermée en Houtain kwamen **verkavelingen met vrijstaande woningen** bij. Daar komt het vocht vooral uit **een verse chape** en nieuwe binnenmuren. Dat water moet eruit voor de parket of de tegels gelegd worden.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwbouw met chape op het hele gelijkvloers**: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator blaast gericht over **een verse chape**, zodat ook de hoek bij de terrasdeur meedroogt." },
      { key: "ttk350", waarom: "Voor **een dorpshuis in Haccourt of Hermalle** dat verdieping per verdieping wordt gerenoveerd: 70 liter per dag." },
      { key: "teddh20", waarom: "Deze bouwkachel van 20 kW warmt **een koud gelijkvloers in de vallei** op, zodat de condensdroger beter werkt. Ze vraagt 400 V." },
    ],
    levering: {
      kop: "Leveren in Oupeye",
      alinea:
        "Over de E313 zijn we in **ruim een uur** in Oupeye. Bij de reservatie kiest u een leverdatum, en we leggen het levermoment **op afspraak** met u vast. De technieker plaatst de toestellen, stelt ze in en meet bij de start. Is de straat van uw verkaveling nog niet aangelegd, meld dat dan vooraf.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Aartselaar ligt ruim een uur van Oupeye. Wie een toestel ophaalt en later terugbrengt, rijdt die rit vier keer. Een bouwdroger moet bovendien **rechtop** vervoerd worden. Afhalen loont dus vooral als u toch geregeld richting Antwerpen rijdt.",
    },
    buren: ["herstal", "juprelle", "bitsingen", "wezet"],
    faq: [
      {
        q: "Hoe lang moet een chape in een nieuwbouw in Hermée drogen voor de parket erop mag?",
        a: "Als vuistregel rekent men zonder hulp een week per centimeter voor de eerste vier centimeter, en daarna langer. Met een grote droger, gesloten ramen en een ventilator over de vloer gaat het sneller. Laat de restvochtigheid meten voor de parketlegger begint.",
      },
      {
        q: "Waarom droogt mijn oud huis in Haccourt zo traag na de renovatie?",
        a: "Oude muren van baksteen of natuursteen zijn dik en hebben vaak geen vochtkering. Ze houden veel water vast en geven het langzaam af, vooral als het gelijkvloers koud is. Een droger met een bouwkachel en voldoende tijd werkt daar beter dan een korte droogbeurt.",
      },
      {
        q: "Kunnen jullie leveren op een werf waar de straat nog niet aangelegd is?",
        a: "Ja, als de bestelwagen veilig tot dicht bij de woning kan rijden. Beschrijf bij de reservatie hoe de toegang eruitziet. Het laatste stuk over het terrein doet de technieker met een steekkar.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een vrijstaande woning op het plateau?",
        a: "Voor een gelijkvloers met chape volstaat vaak één grote droger met een ventilator. Ligt er ook nieuw pleisterwerk op de verdieping, dan zet u daar een tweede droger. We rekenen op het volume van de ruimte, niet alleen op de oppervlakte.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wezet",
    title: "Bouwdroger huren Wezet, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wezet? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wezet",
    kicker: "Luik · Maasstad aan de Nederlandse grens",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Wezet, in het Frans **Visé**, ligt aan de Maas, vlak voor de rivier **Nederland binnenstroomt**. Het Albertkanaal loopt er langs, en bij Ternaaien (Lanaye) liggen de grote sluizen aan de grens. Vanuit Aartselaar rijden we er bijna anderhalf uur over.",
      "Tot de stad horen ook **Argenteau, Cheratte, Richelle en Lixhe**. Cheratte heeft een **steenkoolverleden**, Argenteau ligt tegen de rotsen van het Maasdal, en rond Ternaaien begint het mergelgebied van de Sint-Pietersberg.",
    ],
    bouw: {
      kop: "Een stad aan het water, dorpen tegen de rotswand",
      alineas: [
        "In het centrum staan **oude stadshuizen met kelders**, dicht bij de Maas. De grond is er van nature vochtig, en een kelder blijft er koel. Na een renovatie halen we het bouwvocht uit nieuw pleisterwerk of een nieuwe vloer. **Vocht dat uit de grond blijft komen**, brengt de technieker apart in kaart met een vochtmeting.",
        "In Cheratte en Argenteau staan woningen **tegen de helling**, soms met de achtergevel tegen rots of aarde. Na een natte periode trekt daar vocht door de muur. In de nieuwere wijken rond de stad gaat het om **nieuwbouw met chape en pleisterwerk**, en daar doet een droger wat u verwacht.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor de kelder van een stadshuis bij de Maas.** De adsorptiedroger blijft werken in de kou, waar een condensdroger rendement verliest." },
      { key: "ttk350", waarom: "Voor **een woning in Cheratte of Argenteau** met nieuw pleisterwerk: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "Op **een winterwerf in een oud huis** brengt deze kachel van 30 kW de ruimte boven 15 °C. Ze vraagt krachtstroom op 400 V." },
      { key: "ttv4500", waarom: "Langs **een muur aan de bergkant** blaast hij de natte luchtlaag weg, zodat de droger dat vocht opneemt." },
    ],
    levering: {
      kop: "Leveren in Wezet",
      alinea:
        "De rit van Aartselaar naar Wezet duurt **bijna anderhalf uur**. U kiest een leverdatum bij de reservatie; het precieze uur spreken we **op afspraak** met u af. De technieker plaatst, stelt in en meet. In de oude stadskern en in Argenteau is parkeren soms krap, meld dat vooraf.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Een toestel ophalen in Aartselaar betekent vanuit Wezet **bijna drie uur rijden** heen en terug, en later nog eens om het terug te brengen. Bij een kelder aan de Maas hangt veel af van het juiste type droger en de opstelling. Daar is levering met meting de betere keuze.",
    },
    buren: ["oupeye", "bitsingen", "dalhem", "blegny"],
    faq: [
      {
        q: "Mijn kelder in Wezet ligt vlak bij de Maas. Kan een droger hem droog krijgen?",
        a: "Bouwvocht na een renovatie halen we eruit, ook in een koele kelder, met een adsorptiedroger. Komt het water uit de grond of door de muur, dan keert het terug zodra de droger weg is. De technieker meet bij de plaatsing en zegt u welk van de twee het is.",
      },
      {
        q: "Leveren jullie ook in Ternaaien en Lixhe, tegen de grens?",
        a: "Ja, in alle deelgemeenten van Wezet. Geef bij de reservatie het volledige adres door. Ligt de woning afgelegen, bij de sluizen of op de helling, beschrijf dan ook de toegang zodat de technieker de juiste route neemt.",
      },
      {
        q: "Wat doe ik met een muur die in Argenteau tegen de helling ligt?",
        a: "Na een renovatie droogt die muur sneller met een droger en een ventilator, die de natte luchtlaag tegen de wand wegblaast. Wordt hij na elke regenbui opnieuw nat, dan komt het vocht van buiten. Dat lost een droger niet op, en een meting maakt het verschil duidelijk.",
      },
      {
        q: "Mag de droger blijven draaien als ik niet thuis ben?",
        a: "Ja, de condensdrogers zijn gemaakt om dag en nacht te draaien. Ze vangen het water op of voeren het af via een slang. Houd ramen en buitendeuren dicht en controleer of de afvoerslang goed ligt. De technieker toont dat bij de plaatsing.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bitsingen",
    title: "Bouwdroger huren Bitsingen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bitsingen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bitsingen",
    kicker: "Luik · de Jekervallei aan de taalgrens",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Bitsingen, in het Frans **Bassenge**, ligt in **de vallei van de Jeker**, die van Haspengouw naar Maastricht stroomt. De gemeente grenst aan Riemst en aan Nederland. Wij rijden er vanuit Aartselaar in ruim een uur naartoe.",
      "Bij Bitsingen horen **Boirs, Eben-Emael, Glons, Roclenge-sur-Geer en Wonck**. Eben-Emael is bekend om **het fort aan het Albertkanaal**. In de streek werd lang mergel gewonnen, een zachte kalksteen die ook als bouwsteen diende.",
    ],
    bouw: {
      kop: "Mergel, silex en natte valleibodems",
      alineas: [
        "In de dorpen van de Jekervallei staan **oude huizen en hoeves met mergel en silex** in de muren. Mergel is poreus: hij neemt veel water op en geeft het traag weer af. Bij een renovatie droogt u zo'n muur daarom **gelijkmatig en zonder extra hitte**.",
        "Onderaan de vallei, dicht bij de Jeker, is de grond **vochtig**. Een gelijkvloers zonder vochtkering blijft er koel. Hoger, aan de rand van het plateau, staat **nieuwbouw in verkavelingen**. Daar gaat het vooral om de droogtijd van de chape.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een hoeve of mergelhuis met nieuw pleisterwerk**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een koel gelijkvloers in de Jekervallei**: deze adsorptiedroger haalt ook bij lage temperatuur vocht uit de lucht." },
      { key: "ttk650", waarom: "Voor **een nieuwbouw met chape op het hele gelijkvloers**: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator stuurt **een gerichte luchtstroom over een vloer** die gelijk moet drogen. Hij is spatwaterdicht (IP55)." },
    ],
    levering: {
      kop: "Leveren in Bitsingen",
      alinea:
        "Van Aartselaar tot in de Jekervallei is het **ruim een uur rijden**. U kiest bij de reservatie een leverdatum, en we bevestigen de levering **op afspraak**. Heeft de hoeve een smalle oprit of een onverharde binnenkoer, vermeld dat dan. Zo weet de technieker hoe dicht hij kan komen.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Komt u voor uw werk geregeld in de Antwerpse regio, dan kunt u een toestel **onderweg ophalen**. Anders bent u heen en terug ruim twee uur onderweg, en die rit maakt u opnieuw om het terug te brengen. Vervoer de droger altijd **rechtop**.",
    },
    buren: ["riemst", "oupeye", "wezet", "juprelle"],
    faq: [
      {
        q: "Mag ik een muur in mergelsteen met een bouwdroger drogen?",
        a: "Ja, als u het rustig aanpakt. Mergel neemt veel water op en geeft het traag af. Droogt u te snel en te warm, dan droogt het oppervlak uit terwijl de kern nat blijft. Een droger zonder extra warmte en een vochtmeting bij de start geven het beste resultaat.",
      },
      {
        q: "Kan ik in Bitsingen in het Nederlands terecht?",
        a: "Ja. Vernast is een Vlaams bedrijf uit Aartselaar en werkt in het Nederlands, ook voor werven in Wallonië. Heeft u of uw aannemer vragen in het Frans? Mail of bel ons gerust.",
      },
      {
        q: "Hoe droog ik een hoeve in de Jekervallei na een grondige renovatie?",
        a: "Werk per zone. Sluit de ruimtes af die u wilt drogen, zet in elke zone een droger en plaats een ventilator langs de natste muren. Met dikke muren en een koude vloer duurt het weken. Een tweede meting na enkele weken toont hoe ver u staat.",
      },
      {
        q: "Leveren jullie ook in Eben-Emael en Wonck?",
        a: "Ja, in alle dorpen van Bitsingen. Geef bij de reservatie het volledige adres en bijzonderheden door, zoals een smalle oprit of een woning achter een andere. We plannen de rit samen met andere adressen in de streek.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dalhem",
    title: "Bouwdroger huren Dalhem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dalhem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dalhem",
    kicker: "Luik · het groene land langs de Berwijn",
    rit: { afstand: "circa 130 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Dalhem ligt **tussen de Maasvallei en het Land van Herve**, in een golvend landschap van weiden, hagen en boomgaarden. Het oude centrum ligt aan **de Berwijn**, een zijriviertje van de Maas. Vanuit Aartselaar zijn we er in bijna anderhalf uur.",
      "De gemeente telt acht dorpen: **Berneau, Bombaye, Dalhem, Feneur, Mortroux, Neufchâteau, Saint-André en Warsage**. In het noorden grenst Dalhem aan **Voeren**. Wie hier verbouwt, werkt vaak aan een oude hoeve of aan een woning in een kleine verkaveling.",
    ],
    bouw: {
      kop: "Hoeves in natuursteen, verkavelingen op de heuvel",
      alineas: [
        "Typisch voor de streek zijn **hoeves en dorpshuizen in baksteen**, vaak op een sokkel van natuursteen. Wie een stal of schuur tot woning ombouwt, giet **een nieuwe vloer**, zet binnenmuren en brengt overal pleisterwerk aan. In een groot, open volume verdwijnt dat bouwvocht niet vanzelf, en in het najaar al helemaal niet.",
        "In de dalen langs de Berwijn is de grond nat, en het gelijkvloers blijft er koeler dan hoger op de helling. Op de heuvels staat de nieuwbouw, met **chape en pleisterwerk** die moeten drogen voor de afwerking. De technieker bekijkt bij de plaatsing het volume en verdeelt de toestellen daarnaar.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde stal of schuur** met een groot, open volume: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "**Voor een hoeve die in het najaar wordt afgewerkt.** Deze kachel van 30 kW warmt een koude ruimte op, zodat het drogen vooruitgaat. Ze vraagt 400 V." },
      { key: "ttv4500", waarom: "In een hoge ruimte onder het dak houdt deze ventilator de lucht in beweging, zodat **het pleisterwerk tot bovenaan** gelijk droogt." },
      { key: "ttk350", waarom: "Voor **een dorpshuis in Warsage of Berneau** of een woning in een verkaveling: 70 liter per dag, tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Dalhem, tot op het erf",
      alinea:
        "De rit duurt **bijna anderhalf uur**, het laatste stuk over landelijke wegen. Bij de reservatie kiest u een leverdatum; in Wallonië leveren we **op afspraak**. Ligt de hoeve aan een smalle weg of achter een erf met grind, vermeld dat dan. De technieker zet de toestellen per ruimte op hun plaats.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Van Dalhem naar Aartselaar en terug is **bijna drie uur rijden**. Een hoeve met grote ruimtes vraagt bovendien vaak meer dan één toestel, en dat past niet in elke wagen. Hier kiest u beter voor levering, met een vochtmeting bij de start.",
    },
    buren: ["wezet", "blegny", "voeren"],
    faq: [
      {
        q: "Hoe droog ik een omgebouwde stal met een nieuwe betonvloer?",
        a: "Sluit de ruimte zo goed mogelijk af. Zet een grote droger en een ventilator over de vloer, en een bouwkachel als het buiten koud is. Een groot volume met een dikke vloer heeft weken nodig. Laat de vloer meten voor er tegels of parket op komen.",
      },
      {
        q: "Werkt een bouwdroger in een hoeve zonder verwarming?",
        a: "Een condensdroger heeft een temperatuur boven 15 °C nodig om goed te werken. In een onverwarmde hoeve zetten we er daarom een bouwkachel bij, of kiezen we een adsorptiedroger. De kachel vraagt een aansluiting op 400 volt, dus we vragen vooraf welke stroom er is.",
      },
      {
        q: "Leveren jullie ook in kleine dorpen zoals Feneur en Mortroux?",
        a: "Ja, in alle dorpen van Dalhem. Geef bij de reservatie het adres en de toegang door, vooral als de weg smal is of het huis achter een erf ligt. We combineren de rit met andere leveringen in de streek rond Luik.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een hoeve met twee verdiepingen?",
        a: "Meestal één droger per verdieping, met de trap afgesloten waar dat kan. Een omgebouwde schuur die open is tot onder het dak, telt als één groot volume en vraagt een grotere droger. De technieker rekent dat ter plaatse na.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "blegny",
    title: "Bouwdroger huren Blegny, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Blegny? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Blegny",
    kicker: "Luik · de gemeente van Blegny-Mine",
    rit: { afstand: "circa 130 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Blegny ligt **aan de rand van het Land van Herve**, ten noordoosten van Luik. De gemeente is bekend om **Blegny-Mine**, de oude steenkoolmijn in Trembleur die op de werelderfgoedlijst van UNESCO staat. Wij rijden er vanuit Aartselaar in bijna anderhalf uur naartoe.",
      "Tot Blegny horen **Barchon, Housse, Mortier, Saint-Remy, Saive en Trembleur**. Mijnwerkershuizen, hoeves en nieuwere verkavelingen staan er naast elkaar. In Barchon ligt een van de **forten rond Luik**.",
    ],
    bouw: {
      kop: "Van mijnwerkershuis tot nieuwbouw",
      alineas: [
        "Het **mijnwerkershuis** is hier een vertrouwd beeld: een kleine woning in baksteen, vaak in een rij, met een kelder en een zolder. Bij een renovatie worden kamers samengevoegd en komen er **nieuwe vloeren en nieuw pleisterwerk**. Dat water zit dan in een huis met kleine ramen en weinig luchtstroom.",
        "Richting Dalhem en Herve staan **hoeves in het weiland**, en in Barchon en Saive liggen nieuwere verkavelingen. In die nieuwbouw moet vooral **de chape op het gelijkvloers** drogen voor de vloerbekleding erop mag.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een klein mijnwerkershuis** met een smalle trap: het compacte model, 50 liter per dag, voor een kamer of een zolder." },
      { key: "ttk350", waarom: "Voor **een gerenoveerd huis in Trembleur of Saint-Remy** met nieuw pleisterwerk op beide verdiepingen: 70 liter per dag." },
      { key: "radiaal2250", waarom: "**Over een verse chape in Barchon of Saive** stuurt deze radiaalventilator een gerichte luchtstroom, zodat het gelijkvloers gelijk droogt." },
      { key: "ttv4500", waarom: "Een huis met kleine ramen heeft weinig luchtstroom. Deze ventilator **houdt de lucht in beweging** tussen de natte muren en de droger." },
    ],
    levering: {
      kop: "Leveren in Blegny",
      alinea:
        "Van Aartselaar tot in Blegny zijn we **bijna anderhalf uur** onderweg. U kiest bij de reservatie een leverdatum, en het uur spreken we **op afspraak** af. De technieker draagt de toestellen naar binnen, ook naar boven, stelt ze in en meet bij de start. Is de trap steil en smal, meld het vooraf.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Een toestel ophalen en terugbrengen betekent **twee keer heen en terug** naar Aartselaar, telkens bijna drie uur rijden. Dat loont zelden. Met levering spaart u die tijd en krijgt u de vochtmeting erbij.",
    },
    buren: ["wezet", "dalhem", "soumagne", "luik-stad"],
    faq: [
      {
        q: "Past een bouwdroger door de smalle trap van een mijnwerkershuis?",
        a: "Ons kleinste model is compact en past door de meeste trappen. De grotere drogers vragen meer ruimte. Vermeld bij de reservatie dat het om een smalle trap gaat, dan kiezen we een toestel dat boven raakt.",
      },
      {
        q: "Hoe snel droogt een chape in een nieuwbouw in Barchon?",
        a: "Dat hangt af van de dikte, het type chape en het seizoen. Een zandcementchape heeft zonder hulp vele weken nodig. Met een droger, gesloten ramen en een ventilator over de vloer gaat het sneller. Laat de restvochtigheid meten voor u een vloer legt.",
      },
      {
        q: "Komt het vocht in mijn kelder in Blegny van de oude mijngangen?",
        a: "Dat kunnen wij niet vaststellen; daarvoor heeft u een bouwkundige nodig. De technieker meet wel of het om bouwvocht gaat, dat een droger wegneemt, of om vocht dat blijft terugkomen. In dat laatste geval lost drogen alleen het probleem niet op.",
      },
      {
        q: "Kan de droger op een zolder onder het dak draaien?",
        a: "Ja, maar een zolder wordt in de zomer warm en in de winter koud. Een condensdroger werkt goed boven 15 °C. Op een koude zolder zetten we er een bouwkachel bij, en we leggen de afvoer zo dat het water veilig wegloopt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beyne-heusay",
    title: "Bouwdroger huren Beyne-Heusay, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beyne-Heusay? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beyne-Heusay",
    kicker: "Luik · aan de oostrand van de stad",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Beyne-Heusay ligt **net ten oosten van Luik**, op de helling van de Maasvallei naar het plateau van Herve. De gemeente sluit aan op **Jupille en Grivegnée**, zodat u vaak niet merkt waar Luik ophoudt. Wij zijn er vanuit Aartselaar in ruim een uur.",
      "De gemeente bestaat uit **Beyne-Heusay, Queue-du-Bois en Bellaire**. Zoals een groot deel van de Luikse rand heeft ze een **steenkoolverleden**. De mijnen zijn dicht, maar rijwoningen uit die tijd bepalen nog het straatbeeld, met nieuwere wijken en appartementen ertussen.",
    ],
    bouw: {
      kop: "Rijwoningen op de helling, nieuwbouw ertussen",
      alineas: [
        "Veel oudere woningen staan **op de helling, met een kelder of souterrain aan de lage kant**. Achteraan ligt de grond dan hoger dan de vloer, en na een natte winter **trekt daar vocht door de muur**. Bij een renovatie moet u weten welk vocht bouwvocht is en welk van buiten komt.",
        "In de nieuwere wijken staan **appartementen en eengezinswoningen**. Daar komt het vocht vooral uit **verse chape en nieuw pleisterwerk**. Een appartement heeft weinig volume en weinig luchtverversing, dus het water blijft in de ruimte hangen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "Voor **een rijwoning op de helling** met nieuw pleisterwerk: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "**Voor een souterrain dat half in de grond zit.** De adsorptiedroger blijft werken in een koele, vochtige ruimte." },
      { key: "ttk170", waarom: "Voor **een appartement met nieuw pleisterwerk**: compact, 50 liter per dag, en zuinig met 0,75 kW." },
      { key: "ttv4500", waarom: "Langs **de achtermuur tegen de helling** voert deze ventilator de natte lucht af naar de droger." },
    ],
    levering: {
      kop: "Leveren in Beyne-Heusay",
      alinea:
        "Via de E313 en de E40 zijn we in **ruim een uur** bij u. U kiest een leverdatum bij de reservatie; de levering zelf gebeurt **op afspraak**. In de hellende straten is parkeren soms lastig. Laat ons weten of er plaats is voor een bestelwagen, dan zoekt de technieker de kortste weg naar binnen.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Vanuit Beyne-Heusay kost een toestel ophalen in Aartselaar **ruim twee uur rijden** heen en terug. Moet u toch in Antwerpen zijn, dan kunt u het combineren. Anders is levering eenvoudiger, ook omdat u een bouwdroger niet makkelijk een helling op draagt.",
    },
    buren: ["luik-stad", "fleron", "soumagne"],
    faq: [
      {
        q: "Mijn souterrain ligt half onder de grond. Kan ik het na de renovatie laten drogen?",
        a: "Het bouwvocht wel, met een adsorptiedroger die ook in een koele ruimte werkt. Duwt de grond achteraan water door de muur, dan komt het terug. De technieker meet bij de plaatsing en zegt u of er eerst aan de buitenkant iets moet gebeuren.",
      },
      {
        q: "Kan ik een bouwdroger gebruiken in een appartement in een bewoond gebouw?",
        a: "Ja. Voor een appartement kiezen we meestal het compacte model. Zet het toestel in een kamer met de deur dicht, en verwittig de buren als het dag en nacht moet draaien. Het werkt op een standaard stopcontact.",
      },
      {
        q: "Hoe dicht moet de bestelwagen bij mijn woning in Queue-du-Bois kunnen komen?",
        a: "Zo dicht mogelijk bij de voordeur, maar enkele tientallen meters vormen geen probleem: de technieker heeft een steekkar. Is de straat steil of smal, meld dat dan bij de reservatie. Zo weet hij vooraf waar hij kan stoppen.",
      },
      {
        q: "Hoe lang laat ik een droger staan na nieuw pleisterwerk?",
        a: "Dat hangt af van de dikte en het soort pleister, en van de temperatuur van de muur. Een koude muur of een dikke laag kalkpleister vraagt langer. Laat de muur meten voor u schildert, want verf op een natte muur bladdert later af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fleron",
    title: "Bouwdroger huren Fléron, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fléron? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fléron",
    kicker: "Luik · op het plateau aan de E40",
    rit: { afstand: "circa 130 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Fléron ligt **op het plateau ten oosten van Luik**, aan de weg naar Verviers en het Land van Herve. Vroeger leefde de gemeente van **de steenkoolmijnen**; vandaag is het een woongemeente met veel pendelaars naar Luik. Onze bestelwagen is er in bijna anderhalf uur.",
      "Bij Fléron horen **Magnée, Retinne en Romsée**. Hier ligt ook **het fort van Fléron**, een van de twaalf forten die Brialmont rond Luik liet bouwen. Naar het zuiden daalt het terrein steil af naar de vallei van de Vesder.",
    ],
    bouw: {
      kop: "Mijnwerkerswijken, kelders en nieuwe verkavelingen",
      alineas: [
        "In Retinne en Romsée staan nog **rijen woningen uit de mijntijd**, met een kelder en een smalle tuin. Veel van die huizen krijgen **een volledige renovatie**, met nieuwe elektriciteit, nieuw pleisterwerk en een nieuwe badkamer. Op het plateau is het winderig en koel, en een huis dat lang leeg stond, is koud tot in de muren.",
        "Aan de randen van de gemeente liggen **verkavelingen met vrijstaande en halfopen woningen**. Daar draait het meestal om de chape: hoe lang ze moet drogen en of dat sneller kan. **Vloerverwarming** mag pas na de voorgeschreven wachttijd stap voor stap aan. Tot dan doet een droger het werk.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een mijnwerkershuis in Retinne of Romsée** dat volledig gerenoveerd wordt: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "Een **woning die lang leeg stond**, warmt deze bouwkachel van 20 kW eerst op, zodat het drogen vooruitgaat. Ze vraagt 400 V." },
      { key: "ttk650", waarom: "**Voor een verkavelingswoning met een verse chape**: 110 liter per dag, zodat de vloer sneller klaar is voor afwerking." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator blaast **gericht over een chape**, zodat ook de randen en hoeken van de vloer meedrogen." },
    ],
    levering: {
      kop: "Leveren in Fléron",
      alinea:
        "Via de E313 en de E40 zijn we in **bijna anderhalf uur** in Fléron. Bij de reservatie kiest u een leverdatum, en we leveren **op afspraak**. De technieker plaatst de toestellen, stelt ze in en meet de vochtigheid bij de start. Ligt de woning in een nieuwe straat zonder huisnummer, geef dan een herkenningspunt door.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Een rit van Fléron naar Aartselaar en terug duurt **bijna drie uur**. Afhalen loont dus alleen als u toch in de Antwerpse regio moet zijn. Bij levering staat het toestel **meteen goed opgesteld**.",
    },
    buren: ["beyne-heusay", "soumagne", "chaudfontaine", "trooz"],
    faq: [
      {
        q: "Mijn huis in Retinne stond een jaar leeg. Waarom droogt het zo slecht?",
        a: "Een huis dat lang onverwarmd stond, is koud tot in de muren, en koude muren geven hun vocht traag af. Een condensdroger werkt bovendien pas goed boven 15 °C. Met een bouwkachel erbij komen muren en lucht op temperatuur, en dan droogt het huis vlotter.",
      },
      {
        q: "Mag ik mijn vloerverwarming gebruiken om de chape te drogen?",
        a: "Pas na de wachttijd die de chapeleverancier opgeeft, en dan stap voor stap. Wie te vroeg of te warm stookt, riskeert scheuren in de chape. Tot dan doet een droger het werk, eventueel met een ventilator over de vloer.",
      },
      {
        q: "Leveren jullie ook in Magnée, aan de kant van de Vesder?",
        a: "Ja, in alle deelgemeenten van Fléron. Magnée ligt aan de rand van het plateau, waar sommige straten steil naar de vallei afdalen. Laat bij de reservatie weten of de bestelwagen tot aan de woning kan.",
      },
      {
        q: "Hoeveel stroom verbruikt een bouwdroger?",
        a: "Dat hangt af van het model. Het compacte model vraagt 0,75 kW, de middelste 1,1 kW en de grootste 1,4 kW. Een bouwkachel van 20 of 30 kW verbruikt veel meer, en die zetten we alleen in als het nodig is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "soumagne",
    title: "Bouwdroger huren Soumagne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Soumagne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Soumagne",
    kicker: "Luik · de poort naar het Land van Herve",
    rit: { afstand: "circa 135 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Soumagne ligt **op de overgang van de Luikse rand naar het Land van Herve**, met zijn weiden, hagen en hoeves. De gemeente heeft een eigen afrit op **de E40**, en onder haar grond loopt de spoortunnel van Soumagne van de hogesnelheidslijn naar Aken. Vanuit Aartselaar rijden we er ongeveer anderhalf uur over.",
      "De gemeente telt zes dorpen: **Ayeneux, Cerexhe-Heuseux, Evegnée-Tignée, Melen, Micheroux en Soumagne**. In en rond Micheroux werd **steenkool** gedolven, in Evegnée ligt een van de forten rond Luik, en rond Melen en Cerexhe-Heuseux overheerst het platteland met verspreide hoeves.",
    ],
    bouw: {
      kop: "Hoeves in het weiland, woningen uit de mijntijd",
      alineas: [
        "Op het platteland staan **hoeves in baksteen en natuursteen**, vaak rond een gesloten binnenkoer. Wordt **een stal of schuur een woning**, dan krijgt ze een nieuwe vloer, isolatie en pleisterwerk. Dat bouwvocht moet weg uit een groot volume met dikke muren, en in het koele klimaat van het plateau gaat dat niet vanzelf.",
        "In Micheroux en het centrum van Soumagne staan **kleinere woningen uit de mijntijd**, in rijen of halfopen. Daar renoveert men vaak **kamer per kamer**, en de kelders blijven koel. Wilt u een kelder als bureau of berging inrichten, droog dan eerst het bouwvocht en laat meten of er geen vocht blijft binnendringen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve of omgebouwde schuur** met een groot volume: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "**Voor de koude binnenruimte van een hoeve** in de winter. Deze kachel van 30 kW brengt de ruimte boven 15 °C, zodat een condensdroger goed werkt. Ze vraagt 400 V." },
      { key: "ttk170", waarom: "Voor **één kamer in een woning in Micheroux** met nieuw pleisterwerk: compact, 50 liter per dag." },
      { key: "revolution", waarom: "Voor **een kelder die een nieuwe functie krijgt**: deze adsorptiedroger haalt ook in een koele ruimte vocht uit de lucht." },
    ],
    levering: {
      kop: "Leveren in Soumagne",
      alinea:
        "Via de E313 en de E40 tot de afrit Soumagne zijn we **ongeveer anderhalf uur** onderweg. U kiest een leverdatum bij de reservatie, en het precieze moment leggen we **op afspraak** vast. Ligt de hoeve aan een landweg of achter een poort, beschrijf dan vooraf de toegang. De technieker plaatst de toestellen per ruimte.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Van Soumagne naar Aartselaar en terug bent u **ongeveer drie uur onderweg**. Een hoeve met meerdere ruimtes vraagt bovendien vaak twee of drie toestellen. Levering is hier de logische keuze.",
    },
    buren: ["fleron", "blegny", "herve", "olne"],
    faq: [
      {
        q: "Hoe droog ik een schuur in Soumagne die ik tot woning heb omgebouwd?",
        a: "Werk per zone en houd de ruimte gesloten. Een grote droger, een ventilator langs de natste muren en in de winter een bouwkachel geven het beste resultaat. Een schuur met dikke muren en een nieuwe vloer heeft weken nodig. Laat meten voor u afwerkt.",
      },
      {
        q: "Kan ik een kelder in Micheroux na het drogen als bureau inrichten?",
        a: "Eerst moet het bouwvocht eruit, en daarna moet vaststaan dat er geen vocht van buiten binnenkomt. Het eerste doet een droger. Voor het tweede meet de technieker bij de plaatsing en bij het ophalen. Blijft de waarde hoog, dan is er meer nodig dan drogen.",
      },
      {
        q: "Is er krachtstroom op 400 volt nodig op mijn werf in Melen?",
        a: "Alleen voor de bouwkachels. De drogers en ventilatoren werken op een standaard stopcontact van 230 volt. Heeft de hoeve geen krachtstroom, meld dat dan bij de reservatie. We stellen dan een opstelling zonder kachel voor, bijvoorbeeld met een adsorptiedroger.",
      },
      {
        q: "Hoe plannen jullie een levering zo ver van Aartselaar?",
        a: "We combineren de rit met andere adressen in de streek rond Luik en Verviers. U kiest bij de reservatie een leverdatum, en we spreken het tijdstip met u af. Plaatsing, instelling en vochtmeting horen bij de levering.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chaudfontaine",
    title: "Bouwdroger huren Chaudfontaine, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Chaudfontaine? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Chaudfontaine",
    kicker: "Luik · het kuuroord in het Vesdredal",
    rit: { afstand: "circa 135 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Chaudfontaine ligt net ten zuidoosten van Luik, **in het dal van de Vesdre**. De gemeente is bekend om haar warmwaterbron en om het mineraalwater dat haar naam draagt. Ook **Embourg, Beaufays en Vaux-sous-Chèvremont** horen erbij.",
      "In het dal staan de huizen dicht op elkaar, tussen de rivier, de weg en de spoorlijn. Op de heuvels van Embourg en Beaufays liggen ruimere woonwijken met **vrijstaande huizen**. Vanuit ons magazijn in Aartselaar zijn we bijna anderhalf uur onderweg naar Chaudfontaine.",
    ],
    bouw: {
      kop: "Drogen na het water in het dal, verbouwen op de heuvels",
      alineas: [
        "**De overstromingen van juli 2021** troffen de woningen langs de Vesdre zwaar. Muren die dagenlang water opzogen, geven dat traag af, en gelijkvloerse vloeren moeten vaak opnieuw gelegd worden. Zo'n woning droogt in fasen. Een **vochtmeting** bij de plaatsing toont hoeveel water er nog in de muren zit.",
        "Op de heuvels gaat het meestal om een verbouwing: een nieuwe badkamer, een uitbreiding of **een chape die droog moet zijn** voor de parketlegger. Dat is bouwvocht. Het verdwijnt sneller als u de ramen dicht houdt en per verdieping één droger laat draaien.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een gelijkvloers dat lang onder water stond**: 110 liter per dag en een bereik tot 600 m³, zodat muren en vloer samen drogen." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator blaast **laag over een natte vloer en langs de plinten**, waar het water na een overstroming het langst blijft zitten." },
      { key: "ttk350", waarom: "Voor een verbouwing in Embourg of Beaufays: 70 liter per dag en een bereik tot 400 m³. Dat volstaat voor een gelijkvloers met verse chape of nieuw pleisterwerk." },
      { key: "teddh30", waarom: "Deze kachel van 30 kW brengt **een leegstaande, onverwarmde woning** boven 15 °C, de temperatuur waarboven een condensdroger goed werkt. Hij vraagt een aansluiting op 400 V." },
    ],
    levering: {
      kop: "Leveren in Chaudfontaine: via Luik het dal in",
      alinea:
        "Vanuit Aartselaar rijden we bijna anderhalf uur, **via de E313 naar Luik** en dan het Vesdredal in. In Wallonië leveren we **op afspraak**: u kiest bij de reservatie een leverdatum en wij bevestigen het tijdstip. Langs de weg in het dal is parkeren soms krap. Laat vooraf weten waar de bestelwagen kan stoppen, dan zet de technieker de toestellen meteen op de juiste plek.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: een lange rit",
      alinea:
        "Zelf afhalen kan, maar u rijdt bijna anderhalf uur heen en evenveel terug. Voor één droger loont dat zelden. Na waterschade is leveren de betere keuze: **de technieker meet bij de start**, en met die meting kunt u later nagaan of een muur droog is.",
    },
    buren: ["luik-stad", "fleron", "trooz", "sprimont", "esneux"],
    faq: [
      {
        q: "Mijn woning langs de Vesdre had waterschade. Hoe lang moet ze drogen?",
        a: "Dat hangt af van hoe lang het water stond en van de opbouw van de muur. Een bakstenen muur die dagenlang water opzoog, geeft dat traag af: reken op weken, niet op dagen. Een vochtmeting bij de plaatsing en bij het ophalen toont hoe ver u staat.",
      },
      {
        q: "Mag ik herstellen zodra de muren droog aanvoelen?",
        a: "Liever niet op gevoel. Een muur kan aan de oppervlakte droog lijken terwijl er dieper nog vocht zit, en nieuwe pleister of verf sluit dat vocht dan in. Laat meten voor de afwerking begint; de technieker doet dat bij het ophalen van de toestellen.",
      },
      {
        q: "Leveren jullie ook in Embourg en Beaufays?",
        a: "Ja, Embourg en Beaufays zijn deelgemeenten van Chaudfontaine, en we leveren er op afspraak, net als in Vaux-sous-Chèvremont. Op de heuvels gaat het meestal om een verbouwing, en dan volstaat vaak één droger per verdieping met de ramen dicht.",
      },
      {
        q: "Waarom een kachel naast de droger in een leegstaande woning?",
        a: "Een condensdroger werkt het best boven 15 °C. Een woning die na waterschade leegstaat en niet verwarmd wordt, haalt dat in het voor- en najaar zelden. De kachel brengt de ruimte op temperatuur, zodat de droger per dag merkbaar meer water opvangt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "trooz",
    title: "Bouwdroger huren Trooz, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Trooz? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Trooz",
    kicker: "Luik · dorpen aan de Vesdre",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Trooz ligt **in het Vesdredal, tussen Chaudfontaine en Pepinster**. Bij de gemeente horen Forêt, Fraipont en Nessonvaux: dorpen langs de rivier in het smalle dal, met woonwijken op de hellingen erboven.",
      "Het dal was lang een industriële vallei, met fabrieken langs het water en de spoorlijn. Daar komen de **rijen arbeidershuizen** vandaan die nog dicht bij de Vesdre staan, vaak met de achtergevel tegen de helling. Vanuit Aartselaar rijden we er ongeveer anderhalf uur over.",
    ],
    bouw: {
      kop: "Rijhuizen tussen rivier en helling",
      alineas: [
        "Trooz werd **in juli 2021 zwaar getroffen** door de overstroming van de Vesdre. Veel woningen in het dal zijn sindsdien gestript en heropgebouwd. Het vocht zit daar niet alleen in de pleister, maar **diep in de baksteen en de vloer**, en dan moet een droger wekenlang kunnen draaien.",
        "Daarnaast speelt de helling mee. Een kamer aan de achterkant heeft vaak aarde of rots tegen de muur, en die muur blijft koud en vochtig, ook zonder overstroming. Een droger haalt **bouwvocht en overstromingswater** weg. Water dat uit de helling blijft komen, vraagt een ingreep aan de muur.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een rijhuis dat volledig moet drogen**: 110 liter per dag en een bereik tot 600 m³, genoeg voor vloer en muren samen." },
      { key: "ttv4500", waarom: "In een smal, diep rijhuis beweegt de lucht weinig tussen voor- en achterkant. Deze ventilator van 4 500 m³/u **stuurt de vochtige lucht** naar de droger." },
      { key: "revolution", waarom: "**Voor een koude kamer tegen de helling**: deze adsorptiedroger blijft vocht opnemen waar een condensdroger door de kou weinig rendement haalt." },
      { key: "ttk170", waarom: "Voor een bovenverdieping of een kleine verbouwing in Forêt: compact, 50 liter per dag en 0,75 kW op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Trooz: via Luik het dal in",
      alinea:
        "We rijden ongeveer anderhalf uur, **via Luik** en dan naar beneden naar de Vesdre. In Wallonië leveren we **op afspraak**: u kiest een leverdatum bij de reservatie. In de smalle dorpskernen staat de bestelwagen vaak aan een drukke weg. Meld daarom of er een oprit of een parkeerplek voor de deur is, dan plannen we het lossen daarop.",
    },
    afhalen: {
      kop: "Zelf afhalen is vanuit Trooz een halve dag",
      alinea:
        "Aartselaar ligt ongeveer anderhalf uur rijden van Trooz, enkele richting. Een droger moet bovendien **rechtop vervoerd** worden. Komt u toch, rij dan buiten de spits rond Luik. Voor een woning na waterschade is **leveren met een vochtmeting** bij de start meestal de betere keuze.",
    },
    buren: ["chaudfontaine", "fleron", "olne", "sprimont"],
    faq: [
      {
        q: "Mijn huis in het Vesdredal is gestript na de overstroming. Kan ik nu drogen?",
        a: "Ja, dit is het goede moment. Zonder pleister en vloerbekleding geven muren en vloer hun vocht het makkelijkst af. Houd ramen en deuren dicht terwijl de droger draait. Bij de plaatsing meet de technieker hoe nat de baksteen nog is.",
      },
      {
        q: "Waarom blijft de muur aan de achterkant van mijn huis vochtig?",
        a: "Bij veel huizen in Trooz staat de achtergevel tegen de helling, met aarde of rots ertegen. Die muur blijft koud en neemt bij regen vocht op van buitenaf. Een droger haalt het bouwvocht eruit, maar water uit de helling vraagt een aanpak aan de buitenkant.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een rijhuis met twee verdiepingen?",
        a: "Meestal één droger per verdieping, en na waterschade een ventilator op het gelijkvloers erbij. Geef bij de reservatie de oppervlakte en de hoogte van het water door. De technieker stelt de combinatie samen en past ze ter plaatse aan als dat nodig is.",
      },
      {
        q: "Kunnen jullie leveren als de straat smal en druk is?",
        a: "Ja. De technieker lost zo kort mogelijk en brengt de toestellen met een steekkar naar binnen. Laat bij de reservatie weten of er een oprit of een plek voor de deur is, dan houden we daar bij de planning rekening mee.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "esneux",
    title: "Bouwdroger huren Esneux, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Esneux? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Esneux",
    kicker: "Luik · de meanders van de Ourthe",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Esneux ligt **aan de Ourthe**, ten zuiden van Luik, waar de rivier grote bochten door het bos maakt. Bij de gemeente hoort onder meer **Tilff**, het dorp aan de rivier dat het dichtst bij Luik ligt.",
      "Veel Luikenaars kozen Esneux om **in het groen te wonen**. Op de hellingen staan villa's en vrijstaande huizen op ruime, beboste percelen; in de kernen aan het water staan de huizen dichter op elkaar. Vanuit Aartselaar bent u er in ongeveer anderhalf uur.",
    ],
    bouw: {
      kop: "Aan het water en onder de bomen",
      alineas: [
        "Langs de Ourthe liggen kelders en gelijkvloerse ruimtes dicht bij het rivierpeil. **In juli 2021** trad ook de Ourthe buiten haar oevers, en in Tilff en Esneux moesten woningen daarna drogen. Een kelder bij de rivier vraagt bovendien na **een natte winter** aandacht.",
        "Op de beboste hellingen speelt iets anders. Een villa in de schaduw van de bomen krijgt weinig zon op de gevel, en muren aan de bergkant drogen traag. Bij **de renovatie van een oudere villa**, met nieuw pleisterwerk of een nieuwe vloer, duurt het drogen daardoor langer dan in een huis in open veld.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de renovatie van een villa op de helling**: 70 liter per dag en een bereik tot 400 m³, genoeg voor een grote leefruimte." },
      { key: "ttk650", waarom: "Voor een huis in Tilff of aan de Ourthe na waterschade: **110 liter per dag** en een bereik tot 600 m³, om het water uit muren en vloer te halen." },
      { key: "radiaal2250", waarom: "Voor **een keldervloer bij de rivier**: deze radiaalventilator blaast gericht over de vloer en in de hoeken, waar het vocht het langst blijft hangen." },
      { key: "teddh20", waarom: "Een kelder of een leegstaande villa in de schaduw blijft koel. Deze kachel van 20 kW op 400 V brengt de ruimte op temperatuur voor de droger." },
    ],
    levering: {
      kop: "Leveren in Esneux: langs de Ourthe of over de heuvel",
      alinea:
        "De rit vanuit Aartselaar duurt ongeveer anderhalf uur. Bij de reservatie kiest u een leverdatum, en het uur spreken we **op afspraak** met u af. Een deel van de woningen ligt aan de rivier, een ander deel langs bochtige wegen op de helling. Ligt uw huis aan een smalle bosweg of een steile oprit, **meld dat dan vooraf**, zodat de technieker weet hoe ver de bestelwagen kan komen.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is ver",
      alinea:
        "Vanuit Esneux rijdt u ongeveer anderhalf uur naar Aartselaar, en evenveel terug. Voor een villa met meerdere verdiepingen hebt u bovendien vaak twee of drie toestellen nodig, en die passen zelden samen in een personenwagen. **Laten leveren spaart u die rit.**",
    },
    buren: ["neupre", "seraing", "chaudfontaine", "sprimont", "comblain-au-pont"],
    faq: [
      {
        q: "Mijn kelder in Tilff wordt elke winter vochtig. Helpt een droger?",
        a: "Een droger haalt het vocht uit de lucht en uit de muren, en maakt een vochtige kelder weer bruikbaar. Komt er bij hoog water telkens opnieuw vocht binnen, dan ligt de oorzaak in de kelderwand zelf. De technieker meet bij de plaatsing hoe nat het is.",
      },
      {
        q: "Waarom droogt mijn villa in het bos zo traag na de verbouwing?",
        a: "Omdat de gevels weinig zon krijgen en de lucht onder de bomen vochtiger is. Verluchten met open ramen helpt dan weinig, want de buitenlucht is zelf vochtig. Met de ramen dicht en een droger binnen gaat het sneller en voorspelbaarder.",
      },
      {
        q: "Kan de bestelwagen tot aan een huis op de helling komen?",
        a: "Meestal wel. Bij een steile of onverharde oprit stopt de bestelwagen soms beneden en brengt de technieker de toestellen met een steekkar naar boven. Laat bij de reservatie weten hoe uw oprit eruitziet.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een grote villa?",
        a: "Reken op één droger per verdieping. Een open ruimte groter dan 400 m³ vraagt een zwaarder toestel. Vermeld de oppervlakte en het soort werk bij de reservatie; de technieker bekijkt ter plaatse of de opstelling klopt.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Vermeld bij de reservatie ook welke ruimtes moeten drogen en hoe de woning bereikbaar is, dan bereiden we de levering goed voor.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "neupre",
    title: "Bouwdroger huren Neupré, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Neupré? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Neupré",
    kicker: "Luik · villawijken op de rand van de Condroz",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Neupré ligt **op het plateau ten zuidwesten van Luik**, waar de stad overgaat in de Condroz. De gemeente bestaat uit **Plainevaux, Rotheux-Rimière, Neuville-en-Condroz en Ehein**. In Neuville-en-Condroz ligt de Amerikaanse militaire begraafplaats uit de Tweede Wereldoorlog.",
      "Neupré is vooral een woongemeente, met **villawijken in het bos** en vrijstaande huizen op grote percelen. Veel van die woningen zijn enkele decennia oud en worden vandaag gerenoveerd of uitgebreid. Vanuit Aartselaar rijden we er ongeveer anderhalf uur over.",
    ],
    bouw: {
      kop: "Oudere villa's, vandaag gerenoveerd",
      alineas: [
        "Een oudere villa heeft vaak **een kelder of een kruipruimte**, verouderde beglazing en weinig isolatie. Bij een grondige renovatie komt er in korte tijd veel vocht in huis: nieuw pleisterwerk, **een chape met vloerverwarming**, soms een uitbreiding in metselwerk. Dat moet droog zijn voor de vloerder en de schilder beginnen.",
        "Het bos rond de huizen houdt de lucht vochtig en de gevels in de schaduw. Verluchten helpt dan weinig, want **de buitenlucht brengt zelf vocht mee**. Een droger in een gesloten ruimte werkt beter. Voor een kruipruimte blaast een **adsorptiedroger** droge lucht door het bestaande luik naar binnen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een villa in volle renovatie**: 70 liter per dag en een bereik tot 400 m³, genoeg voor een gelijkvloers met nieuwe pleister en chape." },
      { key: "revolution", waarom: "Voor **de kruipruimte onder een oudere villa**: deze adsorptiedroger brengt droge lucht via slangen, ook als het onder het huis koud blijft." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator blaast over **een nieuwe chape** de vochtige luchtlaag weg, zodat de vloer gelijkmatiger droogt." },
      { key: "ttk170", waarom: "Voor een badkamer of een kleine uitbreiding: compact, 0,75 kW op een standaard stopcontact, zonder hinder voor de rest van het huis." },
    ],
    levering: {
      kop: "Leveren in Neupré: tot aan de villa in het bos",
      alinea:
        "We bereiken Neupré in ongeveer anderhalf uur, **via Luik en de weg naar de Condroz**. In Wallonië leveren we op afspraak: bij de reservatie kiest u een leverdatum. Veel villa's liggen aan rustige wegen met een lange oprit, wat het lossen eenvoudig maakt. De technieker plaatst de toestellen per ruimte en **meet bij de start** hoe nat chape en muren zijn.",
    },
    afhalen: {
      kop: "Zelf afhalen: reken op een volle namiddag",
      alinea:
        "Tot ons afhaalpunt in Aartselaar rijdt u ongeveer anderhalf uur, enkele richting. Bij de renovatie van een hele villa hebt u bovendien vaak meer dan één droger nodig. **Leveren is dan eenvoudiger**: alles komt in één keer en staat meteen op zijn plaats.",
    },
    buren: ["seraing", "esneux", "nandrin", "flemalle"],
    faq: [
      {
        q: "Mijn villa wordt volledig gerenoveerd. Wanneer huur ik een droger?",
        a: "Zodra de pleister en de chape erin zitten en de ramen dicht kunnen. Vroeger heeft weinig zin, want dan loopt de droge lucht weg. Plan de droogtijd mee in, zodat de vloerder en de schilder niet moeten wachten op een vloer die nog nat is.",
      },
      {
        q: "Hoe droog ik een kruipruimte onder mijn villa?",
        a: "Met een adsorptiedroger die buiten de kruipruimte staat en droge lucht via een slang door het bestaande luik naar binnen blaast. U hoeft er zelf niet in. Zo'n ruimte is meestal te koud voor een condensdroger.",
      },
      {
        q: "Mag ik de vloerverwarming gebruiken om de chape sneller te drogen?",
        a: "Pas als de chapeur het opstookschema heeft vrijgegeven, en dan geleidelijk. Een droger en een ventilator werken intussen aan het vocht in de ruimte. Bij het ophalen meet de technieker, zodat u een cijfer hebt voor de vloerder.",
      },
      {
        q: "Waarom helpt verluchten weinig in een huis in het bos?",
        a: "Omdat de lucht onder de bomen zelf vochtig is, vooral in het voor- en najaar. Open ramen brengen dan bijna evenveel vocht binnen als ze afvoeren. Met de ramen dicht en een droger aan haalt u het water wel uit de ruimte.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sprimont",
    title: "Bouwdroger huren Sprimont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sprimont? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sprimont",
    kicker: "Luik · de gemeente van de steengroeven",
    rit: { afstand: "circa 145 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Sprimont ligt **aan de E25**, tussen Luik en de Ardennen. De gemeente is bekend om haar **kalksteengroeven**: de blauwgrijze steen die hier gewonnen wordt, heet Sprimontsteen.",
      "Bij Sprimont horen dorpen als Louveigné, Dolembreux, Gomzé-Andoumont en **Banneux**, het bedevaartsoord. Naast de oude kernen liggen nieuwe verkavelingen voor wie in Luik werkt. Vanuit Aartselaar zijn we er in ongeveer anderhalf uur.",
    ],
    bouw: {
      kop: "Dikke stenen muren en nieuwe verkavelingen",
      alineas: [
        "In de oude kernen staan boerderijen en woningen in kalksteen, met **zeer dikke muren**. Zo'n muur neemt veel vocht op en geeft het traag af. Wie een stenen woning verbouwt met nieuwe kalkpleister of een nieuwe vloer, moet daarom langer drogen dan in een bakstenen huis. Te vroeg afwerken **sluit het vocht in**.",
        "In de nieuwe verkavelingen gaat het om nieuwbouw en chape, dus om bouwvocht. Een droger van het juiste formaat houdt de planning dan haalbaar. Een **onverwarmde ruwbouw** blijft in de winter koud, en dan zet de technieker er een kachel naast.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een verbouwde stenen boerderij**: 70 liter per dag en een bereik tot 400 m³, genoeg voor een woonruimte met nieuw pleisterwerk." },
      { key: "ttv4500", waarom: "Tegen een dikke kalksteenmuur blaast deze ventilator de verzadigde luchtlaag weg, zodat **de muur zijn vocht sneller afgeeft**." },
      { key: "teddh30", waarom: "Voor **nieuwbouw in de winter**: deze kachel van 30 kW verwarmt een ruwbouw tot boven 15 °C. Hij vraagt krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor een badkamer of een zolder in een nieuwe woning in Louveigné of Dolembreux: compact, 0,75 kW en zonder krachtstroom." },
    ],
    levering: {
      kop: "Leveren in Sprimont: rechtstreeks langs de E25",
      alinea:
        "Sprimont ligt **aan de E25 voorbij Luik**, ongeveer anderhalf uur rijden vanuit Aartselaar. Levering in Wallonië gebeurt op afspraak; u kiest een leverdatum bij de reservatie. Op een boerderij met een binnenkoer kan de bestelwagen vaak tot aan de deur. **Vermeld vooraf welke ruimtes moeten drogen**, dan brengt de technieker het juiste aantal toestellen mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: drie uur heen en terug",
      alinea:
        "Naar ons magazijn rijdt u vanuit Sprimont ongeveer anderhalf uur, en evenveel terug. Een droger vervoert u bovendien **rechtop**, dus niet liggend in de koffer. Voor een stenen woning wilt u ook **een meting bij de start**, en die krijgt u wanneer we leveren.",
    },
    buren: ["chaudfontaine", "trooz", "esneux", "aywaille", "theux"],
    faq: [
      {
        q: "Hoe lang moet een muur van Sprimontsteen drogen na een verbouwing?",
        a: "Meestal langer dan een bakstenen muur, omdat de muren zo dik zijn. Reken op weken, afhankelijk van hoeveel water er in pleister en voegen kwam. De technieker meet bij de start en bij het ophalen, zodat u het verschil ziet.",
      },
      {
        q: "Mag ik een stenen boerderij snel opwarmen om te drogen?",
        a: "Liever geleidelijk. Een dikke stenen muur die snel opwarmt, droogt aan de oppervlakte terwijl de kern nat blijft. Een droger met een ventilator en een matige temperatuur geeft een gelijkmatiger resultaat.",
      },
      {
        q: "Leveren jullie ook in Banneux en Louveigné?",
        a: "Ja, Banneux en Louveigné horen bij Sprimont, en we leveren er op afspraak. Geef bij de reservatie het juiste adres en het soort werk door, dan plannen we de rit samen met andere adressen in de streek.",
      },
      {
        q: "Werkt een droger in een koude ruwbouw in de winter?",
        a: "Een condensdroger verliest onder 15 °C veel rendement. In een ruwbouw zonder verwarming zet de technieker daarom een elektrische kachel naast de droger. Die kachel vraagt krachtstroom; meld vooraf of er op de werf een aansluiting van 400 V is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aywaille",
    title: "Bouwdroger huren Aywaille, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aywaille? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aywaille",
    kicker: "Luik · aan de Amblève, poort van de Ardennen",
    rit: { afstand: "circa 155 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Aywaille ligt **in het dal van de Amblève**, aan de E25, waar het landschap overgaat in de Ardennen. Bij de gemeente horen **Remouchamps**, bekend om zijn grotten met een boottocht over een ondergrondse rivier, en Harzé met zijn kasteel.",
      "Het centrum ligt langs de rivier, met huizen en winkels dicht bij het water. Op de hellingen en het plateau erboven liggen dorpen met **oude woningen in natuursteen** en recentere verkavelingen. Vanuit Aartselaar bent u er ruim anderhalf uur onderweg.",
    ],
    bouw: {
      kop: "De Amblève in het dal en kalksteen in de grond",
      alineas: [
        "Langs de Amblève liggen kelders en gelijkvloerse ruimtes laag, en de rivier kan na hevige regen snel stijgen. Na **waterschade** zit het vocht in muren van natuursteen of baksteen, vaak zonder vochtkering. Die drogen traag. **Een ventilator** die de natte lucht van de wand wegblaast, helpt de droger dan.",
        "De ondergrond is hier **kalksteen**, en daarom zijn er grotten. Water zoekt zijn weg door de rots, en een kelder die in de helling is uitgegraven, kan na een natte periode vocht van buitenaf krijgen. Bij een renovatie meet de technieker daarom eerst of het om bouwvocht gaat of om **water uit de grond**.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na waterschade langs de Amblève**: 110 liter per dag en een bereik tot 600 m³ voor een ondergelopen gelijkvloers." },
      { key: "ttv4500", waarom: "Tegen **een natte natuurstenen muur** haalt deze ventilator de verzadigde lucht weg, zodat de droger er vat op krijgt." },
      { key: "revolution", waarom: "Voor **een koude kelder in de helling**: deze adsorptiedroger blijft werken waar het voor een condensdroger te koud is." },
      { key: "ttk350", waarom: "Voor nieuwbouw of een renovatie op het plateau: 70 liter per dag en een bereik tot 400 m³, genoeg voor een gelijkvloers met chape en pleisterwerk." },
    ],
    levering: {
      kop: "Leveren in Aywaille: aan de E25, aan de rand van de Ardennen",
      alinea:
        "Aywaille heeft **een eigen afrit aan de E25**, en de rit vanuit Aartselaar duurt ruim anderhalf uur. In Wallonië leveren we op afspraak: u kiest een leverdatum bij de reservatie. Woont u in een dorp op de hoogte met een smalle toegangsweg, **meld dan vooraf** hoe de bestelwagen tot bij u komt.",
    },
    afhalen: {
      kop: "Zelf afhalen loont vanuit Aywaille zelden",
      alinea:
        "Tot Aartselaar is het ruim anderhalf uur rijden, en dan moet u nog terug. Laat ons liever leveren: de technieker zet de toestellen op de natste plek en **meet bij de start** hoeveel vocht er in de muren zit.",
    },
    buren: ["sprimont", "comblain-au-pont", "hamoir", "ferrieres", "theux"],
    faq: [
      {
        q: "Mijn huis aan de Amblève liep onder. Waar begin ik?",
        a: "Eerst het staande water en het slib weg, dan beschadigde vloerbekleding en pleister eruit. Daarna komt het drogen van muren en vloer. Vermeld bij de reservatie hoe hoog het water stond, dan brengt de technieker de juiste combinatie van droger en ventilator mee.",
      },
      {
        q: "Komt het vocht in mijn kelder uit de rots?",
        a: "Dat kan, vooral als de kelder in de helling is uitgegraven. Kalksteen laat water door barsten en spleten passeren. De technieker meet bij de plaatsing; komt het vocht na elke bui terug, dan lost een droger alleen het bouwvocht op, niet de aanvoer van buiten.",
      },
      {
        q: "Leveren jullie ook in Remouchamps en Harzé?",
        a: "Ja, die dorpen horen bij Aywaille. Harzé ligt hoger op het plateau, Remouchamps in het dal. Geef het adres en het soort werk door, dan spreken we een leverdatum met u af.",
      },
      {
        q: "Hoe lang droogt een stenen huis na waterschade?",
        a: "Een natuurstenen muur zonder vochtkering geeft zijn water traag af, dus reken eerder op enkele weken. Een droger met een ventilator ertegen versnelt dat merkbaar. Laat de muren meten voor u nieuwe pleister of verf aanbrengt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "comblain-au-pont",
    title: "Bouwdroger huren Comblain-au-Pont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Comblain-au-Pont? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Comblain-au-Pont",
    kicker: "Luik · waar de Amblève in de Ourthe vloeit",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Comblain-au-Pont ligt waar **de Amblève uitmondt in de Ourthe**. Boven het dorp rijzen kalksteenrotsen op, en de omgeving telt grotten en oude groeven. Ook **Poulseur**, iets verder stroomafwaarts aan de Ourthe, hoort bij de gemeente.",
      "Het is een kleine gemeente, met een dorpskern in het dal en gehuchten op de hoogte. In de kern staan de huizen **tussen de rivier en de rotswand**, met weinig ruimte opzij. Vanuit Aartselaar rijden we er ruim anderhalf uur over.",
    ],
    bouw: {
      kop: "Twee rivieren aan de voet, rots in de rug",
      alineas: [
        "Bij de samenvloeiing van twee rivieren kan het water na zware regen snel stijgen. Woningen in het dal hebben vaak **een kelder of een gelijkvloers** dicht bij het waterpeil, en na wateroverlast moeten die grondig drogen. Oudere huizen zonder vochtkering trekken bovendien vocht op uit de grond. Dat merkt u aan een **koude, muffe benedenverdieping**.",
        "Een muur die tegen de rotswand staat, blijft koud en vochtig, want kalksteen laat water door. Bij een renovatie maakt de technieker het onderscheid tussen **bouwvocht en water uit de rots**. Het eerste haalt een droger weg; voor het tweede is een ingreep aan de muur nodig.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na wateroverlast**: 110 liter per dag en een bereik tot 600 m³, zodat een ondergelopen kelder of gelijkvloers meteen begint te drogen." },
      { key: "radiaal2250", waarom: "Voor **een natte vloer in een huis aan het water**: deze radiaalventilator blaast gericht over de tegels en in de hoeken, waar het water blijft staan." },
      { key: "teddh20", waarom: "Deze kachel van 20 kW brengt **een koude benedenverdieping** boven 15 °C, zodat de droger beter rendeert. Reken op een aansluiting van 400 V." },
      { key: "ttk170", waarom: "Voor een bovenverdieping of een kleine renovatie in Poulseur: compact, zuinig en makkelijk een smalle trap op te dragen." },
    ],
    levering: {
      kop: "Leveren in Comblain-au-Pont: door het Ourthedal",
      alinea:
        "We rijden ruim anderhalf uur, **via Luik en het Ourthedal** of over de E25 en Aywaille. In Wallonië leveren we op afspraak, op de leverdatum die u bij de reservatie kiest. In de dorpskern is de ruimte tussen rivier en rots beperkt. **Geef door waar de bestelwagen even kan stilstaan**, dan lost de technieker vlot.",
    },
    afhalen: {
      kop: "Afhalen betekent hier een lange dag op de weg",
      alinea:
        "Vanuit Comblain-au-Pont is Aartselaar **ruim anderhalf uur rijden**, enkele richting. Na wateroverlast is leveren de logische keuze: u blijft bij uw woning en de technieker meet meteen hoe nat ze is.",
    },
    buren: ["esneux", "sprimont", "aywaille", "hamoir", "anthisnes"],
    faq: [
      {
        q: "Waarom is mijn benedenverdieping ook zonder overstroming muf?",
        a: "Oudere huizen in het dal hebben vaak geen vochtkering, waardoor de muren vocht uit de grond optrekken. Een droger haalt dat vocht uit de lucht en de muren en maakt de ruimte weer aangenaam, maar de aanvoer van onderuit stopt pas met een ingreep aan de muur zelf.",
      },
      {
        q: "Kan een droger draaien terwijl ik in het huis woon?",
        a: "Ja. De drogers en ventilatoren werken op een standaard stopcontact; alleen de kachel vraagt krachtstroom. Ze maken een constant geluid, zoals een ventilator. Zet ze bij voorkeur in een ruimte met de deur dicht. De technieker toont bij de plaatsing hoe u de waterbak leegt of de slang laat aflopen.",
      },
      {
        q: "Leveren jullie ook in Poulseur en op het plateau?",
        a: "Ja, Poulseur en de gehuchten op de hoogte horen bij Comblain-au-Pont, en we leveren er op afspraak. Vermeld bij een woning op het plateau hoe de toegangsweg eruitziet, dan weet de technieker of hij een steekkar nodig heeft.",
      },
      {
        q: "Hoe weet ik of het vocht in mijn muur van de rots komt?",
        a: "Een vochtmeting op verschillende hoogtes en op verschillende momenten geeft een goed beeld. Blijft de muur aan de rotskant nat terwijl de rest droogt, dan komt het water van buiten. De technieker meet dat bij de start en bij het ophalen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hoei",
    title: "Bouwdroger huren Hoei, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hoei? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hoei",
    kicker: "Provincie Luik · de stad van het fort aan de Maas",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Hoei, in het Frans **Huy**, ligt aan de Maas, op de plek waar de Hoyoux in de rivier uitmondt. Boven de stad staat het fort op de rots, in het centrum de collegiale kerk Notre-Dame. Vanuit ons magazijn in Aartselaar zijn we er in ruim een uur.",
      "Bij de stad horen ook **Tihange**, bekend van de kerncentrale, en Ben-Ahin. U vindt er smalle stadshuizen in de oude kern, naoorlogse woonwijken en villa's op de hellingen boven de vallei.",
    ],
    bouw: {
      kop: "Stadshuizen tussen rivier en rots",
      alineas: [
        "In de oude kern staan **diepe, smalle huizen in natuursteen en baksteen**, vaak met een kelder dicht bij het peil van de rivier. Een renovatie brengt er veel vocht binnen: nieuw pleisterwerk, een chape op de verdieping, soms een keuken in de vroegere kelder. Een koude kelder droogt traag. De technieker doet daarom eerst een vochtmeting, zodat u weet of het vocht van de werken komt of van buitenaf.",
        "In de smalle vallei van de Hoyoux staan de huizen dicht tegen het water en de helling. Na een natte periode trekt er vocht in de achtergevel. **Plan bij zo'n renovatie ruim**: een dikke stenen muur geeft zijn water in weken af, niet in dagen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een stadshuis dat verdieping per verdieping gerenoveerd wordt.** Hij haalt tot 70 liter vocht per dag uit de lucht, in ruimtes tot 400 m³." },
      { key: "revolution", waarom: "**Voor een koele kelder dicht bij de Maas.** Een adsorptiedroger blijft ook bij lage temperaturen vocht opnemen, waar een condensdroger aan rendement verliest." },
      { key: "ttv4500", waarom: "Zet hem voor **een natte achtergevel**. Hij blaast de vochtige luchtlaag weg, zodat de droger het vocht uit de muur blijft opnemen." },
      { key: "ttk170", waarom: "Voor een appartement in Tihange of een bovenwoning in het centrum. Dit compacte toestel draagt u makkelijk over een smalle trap." },
    ],
    levering: {
      kop: "Leveren in Hoei: via de E40 de Maasvallei in",
      alinea:
        "We rijden **via de E40** naar Hoei en zijn ruim een uur onderweg. U kiest een leverdatum bij de reservatie; in Wallonië leveren we op afspraak. In het centrum zijn de straten smal en steil. Laat ons weten **waar de bestelwagen even kan stilstaan**, dan brengt de technieker een steekkar mee. Hij plaatst de toestellen en noteert de vochtwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur enkele rit",
      alinea:
        "Ons afhaalpunt ligt ruim een uur rijden van Hoei, en u maakt die rit twee keer: bij het afhalen en bij het terugbrengen. **Leveren zit in de prijs van een droogpakket**, en de technieker haalt de toestellen achteraf ook weer op.",
    },
    buren: ["amay", "wanze", "villers-le-bouillet", "marchin"],
    faq: [
      {
        q: "Mijn kelder in Hoei ligt vlak bij de Maas. Krijgt een droger hem droog?",
        a: "Bouwvocht en vocht na een lek haalt een droger eruit. Drukt er bij hoog water grondwater door de muur, dan helpt drogen maar tijdelijk. De technieker meet bij de plaatsing welke van de twee het is en zegt u wat een toestel daar kan doen.",
      },
      {
        q: "Kan de technieker tot aan een huis op de helling naar het fort komen?",
        a: "Meestal wel, al komt de bestelwagen niet altijd tot aan de deur. Meld bij de reservatie hoe steil en smal uw straat is. De technieker neemt dan een steekkar mee en brengt de toestellen het laatste stuk te voet.",
      },
      {
        q: "Leveren jullie ook in Tihange en Ben-Ahin?",
        a: "Ja, beide deelgemeenten horen bij Hoei. Geef bij de reservatie het volledige adres op, met postcode en deelgemeente, zodat de technieker meteen naar de juiste straat rijdt.",
      },
      {
        q: "Waarom duurt drogen in een oud stenen huis in Hoei langer?",
        a: "Een muur van natuursteen met kalkmortel houdt veel water vast en geeft het traag af, vooral aan de koude kant van het huis. Met een droger per verdieping en een ventilator tegen de natste wand gaat het sneller. Reken toch eerder op enkele weken dan op een paar dagen.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. De website en de bevestiging van uw reservatie zijn in het Nederlands, maar we bekijken graag samen met u welke toestellen uw werf nodig heeft.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "amay",
    title: "Bouwdroger huren Amay, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Amay? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Amay",
    kicker: "Provincie Luik · Maasoevers en Haspengouwse rand",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Amay ligt aan de Maas, tussen Hoei en Engis. In het centrum staat de **romaanse collegiale kerk Saint-Georges-et-Sainte-Ode**, in Jehay-Bodegnée het waterkasteel van Jehay. Vanuit Aartselaar rijden we er in ruim een uur naartoe.",
      "Langs de rivier liggen bedrijven en de sluis van Ampsin. Verder van het water wordt het landelijker, met **hoeves en verkavelingen** aan de rand van Haspengouw.",
    ],
    bouw: {
      kop: "Rijhuizen bij de Maas, hoeves op het plateau",
      alineas: [
        "In het centrum en in Ampsin staan veel **arbeiderswoningen en rijhuizen** met een smalle gevel en een kelder onder de voorkamer. Wie zo'n huis volledig stript, brengt in korte tijd veel nieuw pleisterwerk en chape binnen. Dat vocht moet eruit voor er vloeren of verf op komen. In een afgesloten ruimte met een droger gaat dat veel sneller dan met open ramen.",
        "Op het plateau gaat het vaker om **nieuwbouw en verbouwde hoeves**. Een schuur die woning wordt, heeft dikke muren en een vloer zonder isolatie, en blijft daardoor lang koud. Warm de ruimte daarom eerst op: **onder 15 °C verliest een condensdroger veel van zijn capaciteit**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijhuis dat volledig vernieuwd wordt.** Met 70 liter per dag droogt hij een gelijkvloers met verse chape." },
      { key: "ttk650", waarom: "**Voor een verbouwde hoeve met een groot volume onder het dak.** Hij haalt 110 liter per dag uit de lucht, in ruimtes tot 600 m³." },
      { key: "teddh30", waarom: "Een schuur die woning wordt, blijft in de winter koud. Deze bouwkachel van 30 kW brengt de ruimte op temperatuur; hij vraagt een aansluiting op 400 V." },
      { key: "ttv4500", waarom: "In een smal, diep rijhuis stuurt hij de lucht van de voorkamer naar de keuken achteraan, waar het pleisterwerk anders nat blijft." },
    ],
    levering: {
      kop: "Leveren in Amay: op afspraak, langs de Maas",
      alinea:
        "We rijden **via de E40** naar Amay, een rit van ruim een uur. Bij de reservatie kiest u een leverdatum, en in Wallonië leggen we het moment met u vast. Ligt uw werf aan een smalle veldweg of achter een poort? **Beschrijf de toegang vooraf**, dan houdt de technieker er rekening mee.",
    },
    afhalen: {
      kop: "Zelf afhalen is vanuit Amay een lange rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ruim een uur rijden van Amay. Afhalen en terugbrengen kost u samen al snel een halve werkdag. **Laat ons liever leveren**: de technieker doet dan meteen een vochtmeting bij de start.",
    },
    buren: ["hoei", "engis", "saint-georges-sur-meuse", "verlaine", "villers-le-bouillet"],
    faq: [
      {
        q: "Ik verbouw een hoeve in Jehay tot woning. Hoeveel drogers heb ik nodig?",
        a: "Dat hangt af van het volume onder het dak en van hoeveel chape en pleisterwerk er nieuw is. Een grote schuur met een open zolder vraagt vaak twee toestellen, en in de winter een bouwkachel. De technieker bekijkt de opstelling bij de plaatsing en past ze aan waar nodig.",
      },
      {
        q: "Mijn rijhuis in Ampsin heeft een vochtige kelder. Wat kan een droger doen?",
        a: "Een droger haalt vocht uit de lucht en uit het oppervlak van muur en vloer. Dat helpt na werken of na een lek. Komt het vocht uit de grond door een muur zonder vochtkering, dan keert het terug. Bij de plaatsing meten we waar het vandaan komt.",
      },
      {
        q: "Moet ik thuis zijn als de technieker komt plaatsen?",
        a: "Iemand moet de deur openen en tonen waar het toestel komt en waar de afvoer heen kan. Daarom spreken we het levermoment met u af. Bij het ophalen volstaat het meestal dat de ruimte toegankelijk is; dat regelt u met de technieker.",
      },
      {
        q: "Kan een bouwdroger blijven draaien terwijl ik niet in de woning woon?",
        a: "Ja, dat is zelfs ideaal: ramen en deuren blijven dicht en niemand loopt in en uit. Het toestel draait dag en nacht. Met een afvoerslang naar een putje of een gootsteen hoeft niemand een opvangbak leeg te maken.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "engis",
    title: "Bouwdroger huren Engis, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Engis? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Engis",
    kicker: "Provincie Luik · een smalle strook langs de Maas",
    rit: { afstand: "circa 130 km", tijd: "ruim een uur" },
    intro: [
      "Engis ligt in een smal stuk van de Maasvallei, tussen Hoei en Luik. De dorpskern, **Hermalle-sous-Huy** en Clermont-sous-Huy liggen tussen de rivier en beboste hellingen. In een grot in Engis werd in de negentiende eeuw een van de eerste bekende **neanderthalerschedels** gevonden.",
      "Langs de rivier en het spoor staat industrie. De woonhuizen liggen vaak tussen de baan en de helling, op het plateau erboven staan recentere woningen. Vanuit Aartselaar zijn we in ruim een uur in Engis.",
    ],
    bouw: {
      kop: "Huizen in een smalle vallei, weinig zon op de gevel",
      alineas: [
        "Een achtergevel die tegen de helling ligt, krijgt weinig zon. **Het vocht blijft er langer hangen** dan in een huis op het open plateau. Na een renovatie ziet u dat aan pleisterwerk dat aan één kant van het huis niet wil drogen. Een droger in de gesloten ruimte en een ventilator gericht op die koude muur verhelpen dat.",
        "Veel huizen langs de Maas zijn **oude arbeiderswoningen** in baksteen of breuksteen, zonder spouw en zonder vochtkering. Na een lek of waterschade droogt u daar een koude, massieve muur. De technieker meet het vocht bij de start en bij het ophalen, zodat u weet **wanneer de schilder kan beginnen**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een gerenoveerde woning langs de Maas.** Met 70 liter per dag en een bereik tot 400 m³ droogt hij een gelijkvloers en een verdieping." },
      { key: "ttv4500", waarom: "Gericht op **de koude achtergevel tegen de helling** houdt hij de lucht in beweging, zodat die kant niet achterblijft op de rest van het huis." },
      { key: "radiaal2250", waarom: "**Na waterschade op het gelijkvloers.** Deze radiaalventilator blaast laag over de vloer en langs de plinten, waar het water het langst blijft zitten." },
      { key: "ttk650", waarom: "Voor een groter project, zoals een volledig gestripte woning: 110 liter per dag, in ruimtes tot 600 m³." },
    ],
    levering: {
      kop: "Leveren in Engis: langs de baan door de vallei",
      alinea:
        "De rit naar Engis duurt ruim een uur. U kiest bij de reservatie een leverdatum, en omdat Engis in Wallonië ligt, leveren we **op afspraak**. Langs de drukke baan kan de bestelwagen niet overal stilstaan. Meld daarom of er **een oprit of een zijstraat** is waar de technieker kan uitladen.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is ver",
      alinea:
        "Vanuit Engis rijdt u ruim een uur naar Aartselaar, en na de huur nog eens om het toestel terug te brengen. Een bouwdroger moet **rechtop in de wagen** staan. Hebt u geen bestelwagen, dan is leveren de eenvoudigste oplossing.",
    },
    buren: ["amay", "saint-georges-sur-meuse", "flemalle", "nandrin"],
    faq: [
      {
        q: "Waarom droogt de achterkant van mijn huis in Engis trager dan de voorkant?",
        a: "Die kant ligt tegen de helling en krijgt weinig zon. De muur blijft er kouder, en de lucht ertegen raakt sneller verzadigd. Een ventilator gericht op die muur en een droger in dezelfde ruimte, met de deuren dicht, maken dat verschil grotendeels goed.",
      },
      {
        q: "Wat doe ik eerst na waterschade op het gelijkvloers?",
        a: "Pomp of trek eerst het staande water weg en verwijder natte isolatie en plinten. Daarna begint het drogen: de droger haalt het vocht weg dat in de vloer en de muren achterblijft. Meld bij de reservatie hoe hoog het water stond, dan voorzien we ook een vloerventilator.",
      },
      {
        q: "Kunnen jullie leveren als er langs de baan geen parkeerplaats is?",
        a: "Ja. Geef bij de reservatie aan of er een oprit, een zijstraat of een plek achter het huis is. Met een steekkar zijn één of twee toestellen snel uitgeladen, zodat de bestelwagen maar kort hoeft stil te staan.",
      },
      {
        q: "Leveren jullie ook in Clermont-sous-Huy?",
        a: "Ja, ook in de hoger gelegen delen van Engis. Laat bij de reservatie weten of de weg naar uw huis smal of steil is, zodat de technieker weet welke route hij het best neemt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wanze",
    title: "Bouwdroger huren Wanze, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wanze? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wanze",
    kicker: "Provincie Luik · suikerfabriek en Mehaignevallei",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Wanze ligt aan de Maas, net stroomopwaarts van Hoei. De gemeente is bekend om **de suikerfabriek**, waar in het najaar tijdens de bietencampagne de vrachtwagens af en aan rijden. Vanuit Aartselaar rijden we er ruim een uur naartoe.",
      "Achter de industriezone stroomt de **Mehaigne** door een groen dal, met Moha, waar de ruïne van het kasteel staat, en Huccorgne. Antheit, Vinalmont en Bas-Oha liggen tussen de Maas en het plateau. U vindt er oude stenen huizen en recente verkavelingen.",
    ],
    bouw: {
      kop: "Dalhuizen aan de Mehaigne, verkavelingen erboven",
      alineas: [
        "In Moha en Huccorgne staan de huizen dicht bij de rivier en tegen de flank van het dal, vaak met **dikke muren in natuursteen**. Zo'n woning blijft van nature koel. In de zomer is dat aangenaam, bij een renovatie werkt het tegen: **koude muren drogen traag**, en vers pleisterwerk blijft er weken donker.",
        "Rond Antheit en Vinalmont is de bebouwing recenter: **nieuwbouw met chape en vloerverwarming** en uitbreidingen achter oudere woningen. Daar draait alles om de planning. De vloerder of tegelzetter wil een meetwaarde zien, en de technieker meet de chape bij het ophalen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor nieuwbouw met een verse chape.** Met 70 liter per dag en een bereik tot 400 m³ blijft de planning van de vloerder haalbaar." },
      { key: "teddh30", waarom: "**Voor een stenen huis dat in de winter onverwarmd verbouwd wordt.** Deze bouwkachel op krachtstroom brengt de ruimte eerst op temperatuur, daarna begint het drogen." },
      { key: "ttv4500", waarom: "Voor een **dikke stenen muur** blaast hij de vochtige luchtlaag weg, zodat de droger vocht uit de muur blijft halen." },
      { key: "ttk170", waarom: "Voor één badkamer of kamer in een bewoond huis. Hij is compact, verbruikt 0,75 kW en past makkelijk door een smalle trapopgang." },
    ],
    levering: {
      kop: "Leveren in Wanze: langs de Maas of door het dal",
      alinea:
        "We rijden **via de E40** naar Wanze, ruim een uur onderweg. U kiest een leverdatum bij de reservatie; in Wallonië maken we voor het levermoment een afspraak met u. Tijdens de bietencampagne is het rond de suikerfabriek drukker op de baan. In de smalle straten van Moha geeft u best vooraf aan **waar de bestelwagen kan stilstaan**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Wanze: reken op een halve dag",
      alinea:
        "Ons magazijn in Aartselaar ligt ruim een uur rijden van Wanze. Afhalen en terugbrengen betekent twee keer die rit. **Leveren is hier logischer**, vooral bij een verbouwing waar de droger enkele weken blijft staan.",
    },
    buren: ["hoei", "villers-le-bouillet", "heron", "braives"],
    faq: [
      {
        q: "Mijn huis in Moha staat tegen de flank van de Mehaignevallei. Wat moet ik weten?",
        a: "Een muur tegen de helling krijgt na veel regen vocht van buitenaf. Een droger haalt het bouwvocht na een renovatie weg, maar tegen water uit de helling kan hij niets. Bij de plaatsing meet de technieker aan welke kant het vocht zit.",
      },
      {
        q: "Hoe weet ik wanneer de chape in mijn nieuwbouw droog genoeg is?",
        a: "Door te meten, niet door dagen te tellen. De vloerder of tegelzetter bepaalt welke grenswaarde geldt voor zijn materiaal. Bij het ophalen meet de technieker de chape, zodat u een cijfer hebt dat u kunt doorgeven.",
      },
      {
        q: "Werken jullie in alle deelgemeenten van Wanze?",
        a: "Ja, van Bas-Oha aan de Maas tot Huccorgne aan de Mehaigne. Vermeld de deelgemeente bij het adres. De dorpen liggen verspreid, en met het volledige adres plant de technieker zijn route correct.",
      },
      {
        q: "Kan ik in een bewoond huis een droger laten draaien?",
        a: "Ja, als de ruimte waar hij staat dicht kan. Zet hem in de kamer die moet drogen, houd de deur toe en gebruik de rest van het huis zoals altijd. Hij draait ook 's nachts door, want drogen werkt het best zonder onderbreking.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "villers-le-bouillet",
    title: "Bouwdroger huren Villers-le-Bouillet, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Villers-le-Bouillet? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Villers-le-Bouillet",
    kicker: "Provincie Luik · op het plateau boven Hoei",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Villers-le-Bouillet ligt op het plateau ten noorden van Hoei, aan de rand van **Haspengouw**. De E42 tussen Namen en Luik loopt door de gemeente, en langs die as zijn de voorbije decennia veel verkavelingen bijgekomen. Vanuit Aartselaar zijn we er in ruim een uur.",
      "Tussen de nieuwe wijken liggen de oude dorpen Warnant-Dreye, Vaux-et-Borset, Vieux-Waleffe en Fize-Fontaine. Daar staan **vierkantshoeves** tussen de akkers, en meer dan één ervan wordt vandaag tot woning verbouwd.",
    ],
    bouw: {
      kop: "Nieuwbouw op het plateau en hoeves die woning worden",
      alineas: [
        "Bij nieuwbouw draait het om **de planning**. De chape moet droog genoeg zijn voor de vloer erop komt, en wie te vroeg begint, riskeert een vloer die loskomt of opzwelt. Een droger van het juiste formaat, in een afgesloten ruimte, maakt die wachttijd korter.",
        "Een **vierkantshoeve** die tot een of meer woningen verbouwd wordt, brengt een groot volume en dikke bakstenen muren mee. Daar staat vaak één toestel per vleugel, en in de winter een bouwkachel om de ruimte eerst op temperatuur te brengen. De technieker verdeelt de hoeve bij de plaatsing in **afzonderlijke droogzones**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling.** Met 70 liter per dag is hij de juiste maat voor een gelijkvloers met verse chape." },
      { key: "ttk650", waarom: "**Voor een vleugel van een vierkantshoeve met een hoog dak.** Hij haalt 110 liter per dag uit de lucht, in ruimtes tot 600 m³." },
      { key: "teddh30", waarom: "Een hoeve op het open plateau koelt in de winter sterk af. Deze bouwkachel brengt de ruimte boven 15 °C, de temperatuur waarboven een condensdroger goed werkt." },
      { key: "ttv4500", waarom: "In een lange stal of schuur stuurt hij de lucht van de ene gevel naar de andere, zodat de verste hoek niet achterblijft." },
    ],
    levering: {
      kop: "Leveren in Villers-le-Bouillet: vlot bereikbaar via de E42",
      alinea:
        "We rijden **via de E40 en de E42**, ruim een uur onderweg. U kiest een leverdatum bij de reservatie, en voor Wallonië leggen we het precieze moment met u vast. Ligt uw hoeve aan een veldweg? **Beschrijf de toegang**, zodat de technieker de toestellen meteen tot in de juiste vleugel kan brengen.",
    },
    afhalen: {
      kop: "Afhalen: ruim een uur enkele rit",
      alinea:
        "Vanuit Villers-le-Bouillet rijdt u ruim een uur naar Aartselaar, en dezelfde rit nog eens bij het terugbrengen. Voor een nieuwbouwwerf of een hoeve **laat u beter leveren**: de technieker bekijkt dan ook het volume en de opstelling, en die bepalen het resultaat evenzeer als het toestel.",
    },
    buren: ["hoei", "wanze", "amay", "verlaine", "braives"],
    faq: [
      {
        q: "Waarom blijft de kelder van mijn nieuwbouw zo lang nat?",
        a: "Tijdens de ruwbouw loopt er regenwater in de bouwput en op de keldervloer, en beton en metselwerk zuigen dat op. Daarna kan het vocht er alleen langzaam uit. Een droger in de afgesloten kelder haalt het er sneller uit dan verluchten met open ramen.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een vierkantshoeve?",
        a: "Meestal één droger per vleugel of per bouwlaag, met de deuren tussen de zones dicht. In de winter komt er vaak een bouwkachel bij. De technieker bekijkt het volume bij de plaatsing en zegt u welke combinatie het best werkt.",
      },
      {
        q: "Kan een droger blijven staan als de werf leeg is?",
        a: "Ja. Hij draait dag en nacht en voert zijn water via een slang af naar een putje of een afvoer. Zorg wel voor een stroompunt dat niet uitvalt wanneer de aannemer 's avonds de werfkast afsluit.",
      },
      {
        q: "Leveren jullie ook in Vieux-Waleffe en Fize-Fontaine?",
        a: "Ja, in alle deelgemeenten van Villers-le-Bouillet. De dorpen liggen ver uit elkaar op het plateau, dus vermeld het volledige adres met postcode. Zo plant de technieker zijn route en spreken we een levermoment met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "verlaine",
    title: "Bouwdroger huren Verlaine, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Verlaine? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Verlaine",
    kicker: "Provincie Luik · een landelijke gemeente in Haspengouw",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Verlaine is een kleine landelijke gemeente in Haspengouw, tussen Hoei en Borgworm. Ze telt vier dorpen: **Verlaine, Bodegnée, Chapon-Seraing en Seraing-le-Château**, omringd door akkers. Vanuit Aartselaar rijden we er in ruim een uur naartoe.",
      "Wie hier verbouwt, werkt meestal aan **een hoeve of een oudere dorpswoning** in baksteen. Aan de rand van de dorpen staat ook wat nieuwbouw.",
    ],
    bouw: {
      kop: "Dorpswoningen en hoeves in Haspengouwse baksteen",
      alineas: [
        "Een oude dorpswoning heeft **massieve bakstenen muren** en vaak een vloer die rechtstreeks op de grond ligt. Opstijgend vocht komt in zulke huizen geregeld voor. Na een injectie of een nieuwe vloer moeten de muur en de chape drogen. Dat gaat **sneller in een afgesloten, verwarmde ruimte**.",
        "Een **stal of schuur die verbouwd wordt**, heeft hoge, open ruimtes. Vochtige lucht komt daar niet vanzelf bij de droger. Eén groot toestel in het midden en een ventilator die de lucht rondstuurt, werken dan beter dan twee kleine toestellen in de hoeken.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoge, open schuur die woning wordt.** Met 110 liter per dag kan hij een groot volume in één ruimte aan." },
      { key: "ttk350", waarom: "**Na een injectie tegen opstijgend vocht.** Met 70 liter per dag haalt hij het vocht uit de gerenoveerde muren en de nieuwe vloer van een dorpswoning." },
      { key: "ttv4500", waarom: "In een hoge stal blijft vochtige lucht onderaan hangen. Deze ventilator stuurt ze rond, zodat de droger ze kan opnemen." },
      { key: "teddh20", waarom: "**Voor een onverwarmde hoeve in de winter.** Deze bouwkachel van 20 kW op 400 V brengt een kamer boven 15 °C, zodat een condensdroger op volle kracht werkt." },
    ],
    levering: {
      kop: "Leveren in Verlaine: via de E40 naar de Haspengouwse dorpen",
      alinea:
        "We rijden **via de E40** en de gewestwegen naar Verlaine, ruim een uur onderweg. U kiest bij de reservatie een leverdatum; in Wallonië leveren we op afspraak. De technieker zet de toestellen per droogzone, legt de afvoerslang en noteert de vochtwaarden. Ligt uw hoeve aan een smalle landweg, meld dan **hoe hij tot aan de schuur kan**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Verlaine: twee keer ruim een uur",
      alinea:
        "Het afhaalpunt in Aartselaar ligt ruim een uur rijden van Verlaine. U rijdt die afstand bij het afhalen en opnieuw bij het terugbrengen. **Leveren is hier de logische keuze**, want ook de ophaling zit erbij.",
    },
    buren: ["amay", "villers-le-bouillet", "saint-georges-sur-meuse", "donceel"],
    faq: [
      {
        q: "Helpt een bouwdroger na een injectie tegen opstijgend vocht?",
        a: "Ja, juist dan. De injectie houdt het vocht van onderuit tegen, maar het water dat al in de muur zit, moet er nog uit. Een droger in de kamer met de deuren dicht versnelt dat flink, zodat u eerder kunt pleisteren of schilderen.",
      },
      {
        q: "Is Seraing-le-Château hetzelfde als Seraing bij Luik?",
        a: "Nee. Seraing-le-Château is een deelgemeente van Verlaine, in landelijk Haspengouw. Seraing is een stad aan de Maas bij Luik. Vermeld bij de reservatie dus de postcode, dan rijdt de technieker naar het juiste adres.",
      },
      {
        q: "Werkt één groot toestel beter dan twee kleine in een open schuur?",
        a: "In een hoge, open ruimte meestal wel, op voorwaarde dat er ook een ventilator de lucht rondstuurt. Twee kleine toestellen in de hoeken drogen vooral hun eigen hoek. De technieker bekijkt bij de plaatsing de vorm van de ruimte en stemt de opstelling daarop af.",
      },
      {
        q: "Mijn vloer ligt direct op de grond. Kan ik die met een droger drogen?",
        a: "De bovenlaag van een nieuwe chape of een natte vloer wel. Een vloer zonder vochtscherm neemt echter vocht van onderuit op, en dan keert het terug. Bij de plaatsing meet de technieker de vloer, zodat u weet of het om bouwvocht gaat.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heron",
    title: "Bouwdroger huren Héron, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Héron? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Héron",
    kicker: "Provincie Luik · akkers boven de Maas, tussen Hannuit en Andenne",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Héron ligt tussen Haspengouw en de Maasvallei, tegen de grens met de provincie Namen. Bij de gemeente horen **Couthuin, Lavoir en Waret-l'Évêque**, landbouwdorpen met grote hoeves en boomgaarden. Vanuit Aartselaar zijn we er in ruim een uur.",
      "Héron heeft geen stadskern. Wie hier verbouwt, werkt meestal aan **een oude hoeve, een dorpshuis in baksteen of een recente woning** aan de rand van een dorp, soms een eind van de verharde weg.",
    ],
    bouw: {
      kop: "Hoeves, dorpshuizen en een flinke afstand tot de baan",
      alineas: [
        "Rond de dorpen staan **grote hoeves met een binnenkoer**. Hun stallen en schuren worden steeds vaker woning. Zo'n verbouwing brengt veel nieuwe chape en pleisterwerk in een groot volume, in muren die van zichzelf al koud zijn. De gebruikelijke opstelling is **één toestel per vleugel**, met de deuren tussen de zones dicht.",
        "In de dorpen staan **oudere huizen met een kelder**. Daar komt het vocht niet altijd van de werken, maar soms ook van buitenaf door de keldermuur. De technieker doet daarom eerst een vochtmeting. Water dat van buiten binnendringt, lost een toestel alleen niet op.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een stal van een vierkantshoeve die woning wordt.** Met 110 liter per dag droogt hij ruimtes tot 600 m³." },
      { key: "ttk350", waarom: "Voor een dorpshuis in Couthuin of Lavoir met een nieuwe vloer en vers pleisterwerk. Hij haalt 70 liter per dag uit de lucht en verbruikt 1,1 kW." },
      { key: "revolution", waarom: "**Voor de koude kelder onder een dorpshuis.** Een adsorptiedroger blijft vocht opnemen bij temperaturen waarop een condensdroger nauwelijks nog werkt." },
      { key: "teddh30", waarom: "In een onverwarmde hoeve brengt deze bouwkachel de ruimte in de winter eerst op temperatuur, zodat de droger zijn volle capaciteit haalt." },
    ],
    levering: {
      kop: "Leveren in Héron: over Hannuit of over Andenne",
      alinea:
        "We rijden **via de E40** naar Héron, ruim een uur onderweg. Bij de reservatie kiest u een leverdatum, en omdat Héron in Wallonië ligt, spreken we het levermoment met u af. Ligt de hoeve aan een landweg of achter een poort? **Beschrijf de toegang**, dan weet de technieker hoe dicht hij bij de werf kan komen.",
    },
    afhalen: {
      kop: "Zelf afhalen? Reken op twee ritten van ruim een uur",
      alinea:
        "Aartselaar ligt ruim een uur rijden van Héron. Voor één toestel loont het zelden om twee keer heen en terug te rijden: een keer om het af te halen, een keer om het terug te brengen. **Laat leveren**: de technieker plaatst, meet en haalt achteraf alles weer op.",
    },
    buren: ["wanze", "burdinne", "andenne"],
    faq: [
      {
        q: "Ik maak van de stal van mijn hoeve in Héron een woning. Hoe pak ik het drogen aan?",
        a: "Verdeel de stal in zones: één droger per ruimte of per vleugel, met de deuren ertussen dicht. In de winter hoort er een bouwkachel bij, want een koude stal remt elke condensdroger. De technieker stelt de opstelling samen bij de plaatsing en meet het vocht bij de start.",
      },
      {
        q: "Komen jullie ook tot aan een hoeve die aan een veldweg ligt?",
        a: "In de meeste gevallen wel. Beschrijf bij de reservatie hoe de weg erbij ligt en of er een poort of een smalle doorgang is. Zo nodig brengt de technieker de toestellen het laatste stuk met een steekkar naar binnen.",
      },
      {
        q: "Waarom een adsorptiedroger in mijn kelder en geen gewone?",
        a: "Een condensdroger werkt met een koude spiraal en verliest rendement onder ongeveer 15 °C. Een kelder die het hele jaar koel blijft, haalt die temperatuur zelden. Een adsorptiedroger werkt volgens een ander principe en blijft ook in de kou vocht uit de lucht halen.",
      },
      {
        q: "Hoe lang laat ik een droger staan in een gerenoveerd dorpshuis?",
        a: "Tot de meting zegt dat het goed is. Dun pleisterwerk droogt in een verwarmde kamer vaak in enkele weken; een dikke chape of een oude muur heeft meer tijd nodig. Bij het ophalen meet de technieker opnieuw, zodat u de waarde zwart op wit hebt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "marchin",
    title: "Bouwdroger huren Marchin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Marchin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Marchin",
    kicker: "Provincie Luik · de Hoyouxvallei en de rand van de Condroz",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Marchin ligt net ten zuiden van Hoei, in de beboste vallei van **de Hoyoux**. Boven het dal begint **de Condroz**, een golvend landschap van heuvelruggen en dalen. Vanuit Aartselaar rijden we er ongeveer anderhalf uur naartoe.",
      "In het dal staan stenen huizen, in Grand-Marchin en Vyle-et-Tharoul vooral dorpswoningen. Op de hellingen liggen recentere woningen, vaak met een **lange oprit**.",
    ],
    bouw: {
      kop: "Natuursteen in het dal, nieuwbouw op de hellingen",
      alineas: [
        "In de vallei zijn veel huizen gebouwd in **natuursteen uit de streek**, met dikke muren en weinig isolatie. Het dal is smal en de zon komt er laat. Wie zo'n huis opknapt, droogt koude muren die hun vocht langzaam afgeven. In de winter hoort **een bouwkachel naast de droger**.",
        "Op de hellingen zijn woningen deels in de grond gebouwd, met een gelijkvloers of kelder dat tegen de helling ligt. Bij een nieuwe chape of tegelvloer draait alles om de timing. De technieker meet bij het ophalen, zodat **de vloerder weet waar hij aan toe is**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een stenen huis in de vallei dat gerenoveerd wordt.** Met 70 liter per dag en een bereik tot 400 m³ droogt hij een gelijkvloers en een verdieping." },
      { key: "teddh30", waarom: "**Voor een woning in het dal, waar de muren koud blijven.** Deze bouwkachel van 30 kW op krachtstroom brengt de ruimte op temperatuur, zodat de droger zijn werk kan doen." },
      { key: "revolution", waarom: "Voor een kelder of gelijkvloers **tegen de helling**. Een adsorptiedroger blijft ook in een koele ruimte vocht opnemen, en via slangen voert hij de vochtige lucht af." },
      { key: "ttv4500", waarom: "Gericht op een **dikke muur in natuursteen** blaast hij de vochtige luchtlaag weg, zodat de droger vocht uit het metselwerk blijft halen." },
    ],
    levering: {
      kop: "Leveren in Marchin: via Hoei de Hoyouxvallei in",
      alinea:
        "We rijden **via de E40 en Hoei** naar Marchin, ongeveer anderhalf uur onderweg. U kiest een leverdatum bij de reservatie; in Wallonië maken we een afspraak voor het levermoment. Ligt uw woning aan een **lange of steile oprit**, meld dan vooraf of een bestelwagen tot bij de deur kan. De technieker brengt zo nodig een steekkar mee.",
    },
    afhalen: {
      kop: "Afhalen vanuit Marchin kost u bijna een halve dag",
      alinea:
        "Aartselaar ligt ongeveer anderhalf uur rijden van Marchin. Heen en terug zit u **drie uur in de wagen** voor één toestel, en bij het terugbrengen nog eens. Leveren zit in de prijs van het droogpakket en bespaart u die ritten.",
    },
    buren: ["hoei", "modave"],
    faq: [
      {
        q: "Waarom drogen de muren van mijn huis in de Hoyouxvallei zo traag?",
        a: "Ze zijn dik, in natuursteen gebouwd en staan in een smal dal waar de zon laat komt. Koude muren geven hun vocht langzaam af, en de lucht ertegen raakt snel verzadigd. Een droger, een bouwkachel en een ventilator in dezelfde ruimte versnellen dat duidelijk.",
      },
      {
        q: "Kan de bestelwagen tot aan mijn huis op de helling?",
        a: "Vaak wel, maar een lange, steile of onverharde oprit kan lastig zijn. Meld het bij de reservatie. De technieker parkeert dan waar de bestelwagen veilig staat en brengt de toestellen met een steekkar tot binnen.",
      },
      {
        q: "Mijn gelijkvloers is half in de helling gebouwd. Is dat vocht bouwvocht?",
        a: "Dat kan, maar het kan ook vocht uit de grond zijn dat door de muur aan de kant van de helling komt. Bij de plaatsing meet de technieker de muren aan beide kanten. Bouwvocht haalt een droger weg; komt het vocht van buiten, dan zegt hij u dat.",
      },
      {
        q: "Hoe lang duurt de rit van Aartselaar naar Marchin?",
        a: "Reken op ongeveer anderhalf uur via de E40 en Hoei, langer bij file rond Brussel of Luik. Daarom spreken we voor de levering in Marchin een afspraak met u af, zodat u niet de hele dag op de werf hoeft te wachten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "saint-georges-sur-meuse",
    title: "Bouwdroger huren Saint-Georges-sur-Meuse, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Saint-Georges-sur-Meuse? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Saint-Georges-sur-Meuse",
    kicker: "Provincie Luik · op de rand van het plateau boven de Maas",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Saint-Georges-sur-Meuse ligt grotendeels **op het plateau boven de Maas**, tussen Flémalle en Amay. Vanaf de rand kijkt u de vallei in, naar de industrie langs de rivier. Vanuit Aartselaar zijn we er in ruim een uur.",
      "Het straatbeeld bestaat vooral uit **woonwijken en verkavelingen** uit de vorige eeuw. Daartussen staan oudere dorpshuizen en hier en daar een hoeve, met de akkers vlak achter de laatste huizen.",
    ],
    bouw: {
      kop: "Woonwijken uit de vorige eeuw, opnieuw onder handen",
      alineas: [
        "Veel woningen dateren van **na de oorlog**: eenvoudige huizen in baksteen, vaak met een kelder onder het hele huis. Wie zo'n huis koopt en volledig renoveert, brengt **in één keer veel bouwvocht** binnen: nieuw pleisterwerk, een chape met vloerverwarming, soms een uitbreiding achteraan.",
        "Een kelder uit die periode is zelden goed afgedicht. Na een natte winter is hij vaak vochtig, ook zonder werken. De technieker meet daarom bij de start of het om bouwvocht gaat of om water van buitenaf. **Dat bepaalt of een droger het probleem oplost.**",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een naoorlogse woning die volledig gerenoveerd wordt.** Met 70 liter per dag droogt hij een gelijkvloers met nieuwe chape." },
      { key: "ttk170", waarom: "Voor een badkamer of één kamer in een bewoond huis. Dit compacte toestel haalt 50 liter per dag uit de lucht, met een verbruik van 0,75 kW." },
      { key: "revolution", waarom: "**Voor een vochtige, koele kelder.** Een adsorptiedroger haalt ook bij lage temperaturen vocht uit de lucht." },
      { key: "ttv4500", waarom: "In een **uitbreiding achteraan** met een nieuwe chape stuurt hij de lucht over de vloer, zodat die gelijkmatig droogt." },
    ],
    levering: {
      kop: "Leveren in Saint-Georges-sur-Meuse: vlak bij de E42",
      alinea:
        "We rijden **via de E40 en de E42** naar Saint-Georges, ruim een uur onderweg. U kiest een leverdatum wanneer u reserveert; in Wallonië leveren we op afspraak. In een verkaveling kan de bestelwagen meestal op de oprit staan. De technieker plaatst de toestellen, legt de afvoer naar een putje en **noteert de vochtwaarden van muur en vloer**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Saint-Georges",
      alinea:
        "Het afhaalpunt ligt ruim een uur rijden van Saint-Georges. Moet u toch richting Antwerpen, dan kunt u een klein toestel zelf meenemen, **rechtop in de wagen**. Voor een volledige renovatie is leveren handiger, omdat de technieker dan meteen de opstelling bepaalt.",
    },
    buren: ["engis", "amay", "verlaine", "flemalle"],
    faq: [
      {
        q: "Mijn naoorlogse kelder in Saint-Georges is altijd vochtig. Helpt een droger?",
        a: "Tegen vochtige lucht en tegen bouwvocht na werken wel. Komt het water van buitenaf door een muur zonder afdichting, dan keert het terug zodra het toestel weg is. De technieker meet bij de plaatsing en zegt u welke van de twee het is.",
      },
      {
        q: "Hoe droog ik een nieuwe chape met vloerverwarming?",
        a: "Laat de chape eerst uitharden en stook de vloerverwarming daarna op volgens het schema van de installateur. Zet ondertussen een droger in de ruimte, met de deuren dicht. Zo verdwijnt het vocht dat uit de chape komt ook werkelijk uit de ruimte. Bij het ophalen meten we de chape.",
      },
      {
        q: "Mag ik in een bewoond huis een droger 's nachts laten draaien?",
        a: "Ja, en dat is ook de bedoeling: drogen werkt het best zonder onderbreking. Zet het toestel op een harde vloer en niet tegen de muur van een slaapkamer, dan stoort het geluid het minst.",
      },
      {
        q: "Ligt Saint-Georges-sur-Meuse in jullie leverzone?",
        a: "Ja, we leveren in heel de gemeente, op het plateau en aan de kant van de vallei. Geef bij de reservatie het volledige adres en de postcode op. Daarna spreken we met u het moment van levering af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "modave",
    title: "Bouwdroger huren Modave, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Modave? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Modave",
    kicker: "Provincie Luik · de Hoyouxvallei in de Condroz",
    rit: { afstand: "circa 145 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Modave ligt **in de Condroz, ten zuiden van Hoei**. De gemeente is vooral bekend om **het kasteel van Modave**, dat hoog op een rotswand boven **de vallei van de Hoyoux** staat. Ook **Strée, Vierset-Barse en Outrelouxhe** horen erbij: dorpen met hoeves, kerken en woningen in grijze natuursteen.",
      "De Hoyoux heeft hier **een diep dal in de kalksteen** uitgesleten, en in de vallei liggen waterwinningen. Op de ruggen errond is het landschap open en agrarisch. Wie in Modave verbouwt, werkt meestal aan **een oude stenen woning**, in het dal of op de hoogte. Vanuit Aartselaar zijn we er in ruim anderhalf uur.",
    ],
    bouw: {
      kop: "Hoeves in kalksteen en woningen in het dal van de Hoyoux",
      alineas: [
        "**Een Condrozische hoeve** heeft **dikke muren van kalk- en zandsteen**, gemetseld met kalkmortel en zonder vochtkering. Verbouwt u zo'n hoeve of een stal tot woning, dan komen er nieuwe pleister, een chape en soms vloerverwarming op een ondergrond die zelf al vocht bevat. Die muren geven hun water traag af. Een droger blijft hier dus langer staan dan in een nieuwbouw.",
        "**In het dal van de Hoyoux** ligt de grond laag en koel. Kelders en gelijkvloersen van oudere huizen langs de beek warmen in een natte winter nauwelijks op. **Onder 15 °C verliest een condensdroger rendement.** De technieker meet daarom eerst de temperatuur en zet er zo nodig een kachel bij. Op de hoogte, in Strée of Outrelouxhe, gaat het vaker om de renovatie van een dorpswoning of om een aanbouw tegen een oud stenen huis.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een verbouwde hoeve met nieuwe pleister en chape**: 70 liter per dag en een bereik tot ongeveer 400 m³, genoeg voor een volledig gelijkvloers." },
      { key: "teddh30", waarom: "Brengt een koude woning in het dal van de Hoyoux eerst op temperatuur, zodat de droger ernaast vocht kan opnemen. De kachel vraagt een aansluiting op 400 V." },
      { key: "revolution", waarom: "**Voor een kelder in kalksteen die nooit boven tien graden komt**: deze adsorptiedroger blijft ook in de kou werken." },
      { key: "ttv4500", waarom: "Langs een dikke natuurstenen muur blijft vochtige lucht hangen. Deze ventilator zet ze in beweging, zodat de droger er vat op krijgt." },
    ],
    levering: {
      kop: "Leveren in Modave: via Hoei de Condroz in",
      alinea:
        "Vanuit Aartselaar rijden we **via Hoei** naar de Hoyouxvallei, een rit van ruim anderhalf uur. U kiest bij de reservatie een leverdatum; in Wallonië leveren we **op afspraak**. Ligt de hoeve aan een smalle landweg of op een erf met kasseien, meld dat dan vooraf. De technieker neemt een steekkar mee, zet de toestellen per ruimte en doet bij de start een vochtmeting.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar loont vanuit Modave zelden",
      alinea:
        "Een enkele rit duurt ruim anderhalf uur, dus heen en terug bent u **ruim drie uur onderweg**. Een droger moet bovendien rechtop in de wagen, en voor een hoeve hebt u meestal meer dan één toestel nodig. **Laten leveren is hier de logische keuze**: levering, plaatsing en ophaling horen bij het droogpakket.",
    },
    buren: ["marchin", "clavier", "havelange"],
    faq: [
      {
        q: "Hoe lang droogt een verbouwde hoeve in Condrozische natuursteen?",
        a: "Langer dan een nieuwbouw. Een dikke muur van kalk- of zandsteen zonder vochtkering geeft zijn water traag af, en nieuwe pleister of chape droogt maar zo snel als de ondergrond toelaat. Reken eerder op weken dan op dagen. De technieker meet bij de start en bij de ophaling, zodat u het verloop ziet.",
      },
      {
        q: "Mijn huis ligt in het dal van de Hoyoux en blijft koud. Werkt een droger daar?",
        a: "Ja, maar een condensdroger heeft warmte nodig. Komt de ruimte niet boven 15 °C, dan zetten we er een elektrische kachel bij of kiezen we een adsorptiedroger, die ook in een koude kelder vocht opneemt. Vermeld bij de reservatie dat het om een onverwarmde ruimte gaat.",
      },
      {
        q: "Kan een droger mijn vochtige kelder in Modave blijvend oplossen?",
        a: "Niet als het vocht van buitenaf blijft komen. Een droger haalt bouwvocht en het water na een lek of een overstroming weg. Trekt er grondwater door de keldermuur, dan komt het vocht terug zodra het toestel weg is. De technieker meet bij de plaatsing en zegt u eerlijk wat een droger hier kan doen.",
      },
      {
        q: "Werken jullie ook in Strée, Vierset-Barse en Outrelouxhe?",
        a: "Ja, dat zijn deelgemeenten van Modave en we leveren er op dezelfde manier. We combineren de rit naar de Condroz met andere adressen in de streek. U kiest bij de reservatie een leverdatum, en we spreken het uur van de levering met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "clavier",
    title: "Bouwdroger huren Clavier, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Clavier? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Clavier",
    kicker: "Provincie Luik · zes dorpen in de Condroz",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Clavier is een landelijke gemeente **in het hart van de Condroz**. Ze telt zes dorpen: **Clavier, Bois-et-Borsu, Les Avins, Ocquier, Pailhe en Terwagne**. Het landschap volgt het patroon van de streek, met **langgerekte ruggen van zandsteen** en daartussen **dalen in kalksteen**. Op de hoogte liggen akkers, in de laagte weiden.",
      "De dorpen zijn grotendeels **in natuursteen gebouwd**, en **Ocquier** heeft zijn oude kern goed bewaard. Naast de oude hoeves verschijnen **nieuwe woningen aan de dorpsranden**. Vanuit Aartselaar rijden we in ruim anderhalf uur naar Clavier.",
    ],
    bouw: {
      kop: "Stenen dorpshuizen en nieuwbouw aan de rand van het dorp",
      alineas: [
        "**Renoveert u een oud huis in Ocquier of Pailhe**, dan werkt u met dikke muren van natuursteen die al lang vocht opnemen en weer afgeven. Nieuwe kalkpleister of binnenisolatie sluit dat vocht op als de muur niet eerst droogt. **De technieker meet de muur vóór de afwerking.** Zo weet u of hij klaar is voor de volgende laag.",
        "**Bij nieuwbouw aan de rand van een dorp** gaat het om de bekende werfvragen: een chape die droog moet zijn voor de vloerder, pleisterwerk dat klaar moet zijn voor de schilder. Een woning op een open perceel staat in de wind en koelt in de winter snel af. Houd de ramen dicht en zet **een droger per bouwlaag**, dan blijft de planning haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "Voor een nieuwe woning aan de dorpsrand: 70 liter per dag en een bereik tot ongeveer 400 m³, **geschikt voor een gelijkvloers met verse chape**." },
      { key: "ttk170", waarom: "**Voor één kamer in een oud dorpshuis** dat u kamer per kamer renoveert: een compact toestel dat 50 liter per dag opneemt, voor ruimtes tot ongeveer 250 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht over een verse chape en in de hoeken van een stenen kamer, waar het vocht het langst blijft hangen." },
      { key: "teddh20", waarom: "Een winterwerf op een open perceel koelt snel af. **Deze kachel van 20 kW houdt de ruimte boven 15 °C**, waar een condensdroger goed werkt. Ze vraagt een aansluiting op 400 V." },
    ],
    levering: {
      kop: "Leveren in Clavier: vermeld het juiste dorp",
      alinea:
        "De rit van Aartselaar naar Clavier duurt **ruim anderhalf uur**, via Luik of via Hoei, afhankelijk van het dorp. Vermeld bij de reservatie **in welk van de zes dorpen** de werf ligt; dat helpt bij de planning. U kiest een leverdatum en we spreken de levering op afspraak met u af. De technieker zet de toestellen op hun plaats, stelt ze in en meet bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Clavier: reken op een halve dag",
      alinea:
        "Naar ons afhaalpunt in Aartselaar en terug bent u **ruim drie uur onderweg**, telkens ruim anderhalf uur per richting. Bij een renovatie die weken duurt, brengt u de toestellen achteraf ook terug: dat is twee keer een halve dag. **Bij een droogpakket horen levering en ophaling erbij.**",
    },
    buren: ["modave", "tinlot", "ouffet", "havelange"],
    faq: [
      {
        q: "Moet een natuurstenen muur droog zijn voor ik hem bepleister of isoleer?",
        a: "Ja. Een oude muur van zand- of kalksteen bevat altijd wat vocht, maar na sloopwerk, nieuwe voegen of een nieuwe vloer zit er veel meer in. Sluit u dat op achter pleister of binnenisolatie, dan zoekt het een andere weg naar buiten. De technieker meet de muur en zegt u wanneer hij klaar is.",
      },
      {
        q: "Leveren jullie in alle dorpen van Clavier, ook in Les Avins en Terwagne?",
        a: "Ja, we leveren in alle zes dorpen van de gemeente. Geef bij de reservatie het volledige adres en beschrijf hoe de werf bereikbaar is, want sommige hoeves liggen aan een smalle landweg buiten de kern. Dan plannen we de bestelwagen en de steekkar daarop.",
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig voor een nieuwbouw in de Condroz?",
        a: "Meestal één droger per bouwlaag, aangevuld met een ventilator bij een verse chape. Het juiste aantal hangt af van het volume, het materiaal en de laagdikte. Die gegevens vult u in de Calculator in, en u ziet vooraf de pakketprijs met levering, plaatsing en ophaling.",
      },
      {
        q: "Ik spreek liever Frans. Kan ik toch bij jullie reserveren?",
        a: "Ja. De reservatie loopt via onze Nederlandstalige website, maar hebt u vragen in het Frans, mail of bel ons dan gerust. We overlopen samen het adres, de ruimtes die moeten drogen en de leverdatum die u kiest.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ouffet",
    title: "Bouwdroger huren Ouffet, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ouffet? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ouffet",
    kicker: "Provincie Luik · Condroz tussen Ourthe en Hoyoux",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Ouffet ligt **op het Condroz-plateau tussen de Ourthevallei en de Hoyoux**, ten zuiden van Luik. De gemeente bestaat uit **Ouffet, Warzée en Ellemelle**: rustige dorpen met **boerderijen in natuursteen** en verspreide gehuchten in een groen landschap.",
      "Veel kopers zoeken hier **een oude woning om op te knappen**, en sommige huizen zijn **tweede verblijven** die een deel van het jaar leeg staan. Na een winter dicht en onverwarmd ruikt zo'n huis vaak muf en verschijnen er **vochtplekken onderaan de muren**. Vanuit Aartselaar rijden we in ruim anderhalf uur naar Ouffet.",
    ],
    bouw: {
      kop: "Een huis dat de winter leeg stond, en een hoeve in renovatie",
      alineas: [
        "**Een tweede verblijf** staat in de winter vaak op een lage stand of helemaal zonder verwarming. Aan de koude binnenkant van dikke stenen muren slaat dan **vocht neer**, en textiel, kasten en plafonds nemen het op. Met een droger en een kachel brengt u zo'n huis in het voorjaar weer op peil, voordat schimmel zich vastzet.",
        "**De renovatie van een stenen hoeve in Warzée of Ellemelle** vraagt een andere aanpak. Er wordt gesloopt en opnieuw gepleisterd, en vaak komt er een nieuwe vloer met vloerverwarming. Al dat water moet weer uit het huis voordat de vloerder of de schilder kan beginnen. **De technieker meet bij de start**, zodat u weet waar u staat.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een tweede verblijf dat na de winter muf ruikt**: een compacte droger van 50 liter per dag voor ruimtes tot ongeveer 250 m³." },
      { key: "teddh20", waarom: "Brengt een huis dat maanden onverwarmd stond eerst op temperatuur. **Zonder warmte neemt een condensdroger weinig vocht op.** Deze kachel vraagt een aansluiting op 400 V." },
      { key: "ttk350", waarom: "Voor de verbouwing van een hoeve: 70 liter per dag voor een gelijkvloers met nieuwe pleister, chape en vloerverwarming." },
      { key: "ttv4500", waarom: "In een stenen woning met veel kleine kamers brengt deze ventilator de droge lucht ook in de hoeken waar het vocht blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Ouffet: ook als u er zelf niet woont",
      alinea:
        "Vanuit Aartselaar rijden we **in ruim anderhalf uur** via Luik naar het plateau. U kiest bij de reservatie een leverdatum, en we leggen het uur op afspraak vast. Is het een tweede verblijf waar u niet altijd bent, **laat ons dan weten wie de deur opent**. De technieker zet de toestellen, stelt ze in en laat ze draaien tot de ophaling.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vooral als u toch uit Vlaanderen komt",
      alinea:
        "Woont u in Vlaanderen en rijdt u toch naar uw tweede verblijf in Ouffet, dan kunt u **een toestel meenemen op de heenweg**. Ons afhaalpunt ligt **aan de A12 in Aartselaar**, ruim anderhalf uur van Ouffet. Een droger reist rechtop mee. Voor een volledige renovatie met meerdere toestellen is leveren eenvoudiger.",
    },
    buren: ["clavier", "tinlot", "anthisnes", "hamoir"],
    faq: [
      {
        q: "Mijn tweede verblijf in Ouffet ruikt muf na de winter. Helpt een bouwdroger?",
        a: "Ja, als het om condensvocht gaat in een huis dat lang koud stond. Zet de verwarming of een kachel aan en laat een droger een week of twee draaien met de ramen dicht. Komen de plekken onderaan de muur daarna terug, dan gaat het om opstijgend vocht, en dat lost een droger niet blijvend op.",
      },
      {
        q: "Moet ik ter plaatse zijn als de bouwdroger geleverd wordt?",
        a: "Iemand moet de deur openen en de technieker tonen welke ruimtes moeten drogen. Dat mag een buur, een aannemer of een familielid zijn. Geef bij de reservatie door wie dat is, dan spreken we het leveruur met die persoon af. Bij de ophaling werkt het op dezelfde manier.",
      },
      {
        q: "Kan een oude elektrische installatie op het platteland de toestellen aan?",
        a: "Een droger van 50 of 70 liter per dag werkt op een stopcontact van 230 V. Een elektrische bouwkachel vraagt een aansluiting op 400 V, en die is in een oud landelijk huis niet altijd aanwezig. Verdeel de toestellen ook over verschillende stroomkringen. De technieker bekijkt de installatie bij de plaatsing.",
      },
      {
        q: "Hoe ver is Ouffet van jullie magazijn?",
        a: "Ongeveer honderdvijftig kilometer, een rit van ruim anderhalf uur via Luik. Levering, plaatsing en ophaling horen bij het droogpakket. We combineren de leveringen in de Condroz met andere adressen in de streek, zodat de technieker niet voor één toestel heen en terug rijdt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tinlot",
    title: "Bouwdroger huren Tinlot, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tinlot? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tinlot",
    kicker: "Provincie Luik · open plateau in de Condroz",
    rit: { afstand: "circa 145 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Tinlot is een kleine landelijke gemeente **op het Condroz-plateau, tussen Nandrin en Clavier**. Ze ontstond bij de fusie van 1977 uit **Abée, Fraiture, Ramelot, Seny en Soheit-Tinlot** en kreeg haar naam van dat laatste dorp. Het landschap is **open en golvend**, met grote akkers, hoeves op de ruggen en bosjes in de laagtes.",
      "Naast oude **hoeves en dorpshuizen in natuursteen** staan in Tinlot **villa's en vrijstaande woningen** op ruime percelen. U vindt hier dus zowel renovatie in steen als nieuwbouw. Vanuit Aartselaar rijden we er in ongeveer anderhalf uur naartoe.",
    ],
    bouw: {
      kop: "Vrijstaande nieuwbouw in de wind, en hoeves in zandsteen",
      alineas: [
        "**Een vrijstaande woning op het open plateau** vangt van alle kanten wind. Op een winterwerf koelt het casco snel af, en een pas gegoten chape droogt dan nauwelijks. Met de ramen dicht, een kachel en **een droger per bouwlaag** kan de vloerder op tijd beginnen in plaats van een maand later.",
        "**Een oude hoeve in Seny of Abée** heeft dikke muren van zand- en kalksteen, en vaak wordt er een stal of schuur tot woning verbouwd. Zo'n schuur heeft **hoge ruimtes en weinig binnenmuren**, en dus een groot luchtvolume. Daar telt de capaciteit van de droger meer dan zijn formaat.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur met een hoge open ruimte**: 110 liter per dag en een bereik tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor een vrijstaande nieuwbouw, één per bouwlaag: 70 liter per dag voor verse chape en pleisterwerk in ruimtes tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "Een casco op het open plateau koelt in de winter snel af. **Deze kachel van 30 kW houdt de ruimte warm genoeg** voor de droger. Ze werkt op krachtstroom (400 V)." },
      { key: "radiaal2250", waarom: "Blaast droge lucht gericht over een verse chape, zodat de vloer gelijkmatig droogt en niet alleen aan de randen." },
    ],
    levering: {
      kop: "Leveren in Tinlot: via Luik het plateau op",
      alinea:
        "Vanuit Aartselaar rijden we **over de E313 naar Luik** en dan het plateau op, samen ongeveer anderhalf uur. De leverdatum kiest u bij de reservatie; het uur spreken we met u af. Ligt de werf aan een onverharde oprit of een veldweg, meld dat dan vooraf. **De technieker neemt een steekkar mee** en plaatst de toestellen per bouwlaag.",
    },
    afhalen: {
      kop: "Afhalen vanuit Tinlot kost u een halve dag",
      alinea:
        "Met ongeveer anderhalf uur per richting bent u heen en terug **zo'n drie uur onderweg**. Twee of drie drogers en een kachel voor een nieuwbouw passen bovendien niet in een personenwagen. **Bij een droogpakket horen levering en ophaling**, net als de vochtmeting bij de start en bij de ophaling.",
    },
    buren: ["nandrin", "clavier", "ouffet"],
    faq: [
      {
        q: "Mijn chape droogt niet in een nieuwbouw op het open veld. Wat loopt er mis?",
        a: "Meestal is het te koud. Een casco zonder verwarming op een winderig perceel komt in de winter nauwelijks boven tien graden, en dan droogt een chape bijna niet. Met de ramen dicht, een kachel en een droger erbij komt het drogen op gang. De technieker meet bij de start hoe nat de vloer is.",
      },
      {
        q: "Welke droger past bij een verbouwde schuur met een hoge nok?",
        a: "Een schuur heeft veel volume en weinig tussenmuren. Kies daarom eerder één grote droger van 110 liter per dag dan drie kleine. Een ventilator zet ook de lucht onder de nok in beweging. Vul het volume in de Calculator in, dan ziet u welke combinatie past.",
      },
      {
        q: "Leveren jullie in Seny, Abée, Fraiture, Ramelot en Soheit-Tinlot?",
        a: "Ja, we leveren in alle vijf dorpen van Tinlot. Vermeld bij de reservatie het juiste dorp en hoe de werf bereikbaar is. Zo plant de technieker de rit goed en komt hij niet aan de verkeerde kant van het plateau uit.",
      },
      {
        q: "Hoe weet ik dat de vloer droog genoeg is voor de vloerder?",
        a: "De technieker meet het vochtgehalte bij de plaatsing en bij de ophaling. Die laatste meting geeft u door aan de vloerder, want hij bepaalt welke grenswaarde zijn vloer vraagt. Is de chape nog te nat, dan bespreken we samen of de toestellen langer blijven staan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nandrin",
    title: "Bouwdroger huren Nandrin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Nandrin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Nandrin",
    kicker: "Provincie Luik · de Condroz aan de rand van Luik",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Nandrin ligt **aan de noordrand van de Condroz**, ten zuidwesten van Luik. Bij de gemeente horen **Saint-Séverin, Villers-le-Temple en Yernée-Fraineux**. Saint-Séverin heeft **een romaanse kerk**, en Villers-le-Temple dankt zijn naam aan **een commanderij van de tempeliers**.",
      "Omdat Luik dichtbij ligt, verschenen rond de oude dorpskernen **villa's en vrijstaande woningen** op ruime, groene percelen. Veel van die huizen worden nu **gerenoveerd en uitgebreid**. Vanuit Aartselaar rijden we in ongeveer anderhalf uur naar Nandrin.",
    ],
    bouw: {
      kop: "Villa's uit de jaren zeventig en tachtig, en oude stenen kernen",
      alineas: [
        "**Een villa uit de jaren zeventig of tachtig** krijgt bij een renovatie vaak nieuwe isolatie, een nieuwe vloer met vloerverwarming en een uitbreiding aan de tuinkant. Daarna zit er **veel water in chape en pleister**, en in een goed geïsoleerde woning verdwijnt dat niet vanzelf. Met een droger per bouwlaag blijft de planning van de afwerking haalbaar.",
        "**In de oude kernen van Saint-Séverin en Villers-le-Temple** staan woningen en hoeves in natuursteen, met muren zonder vochtkering. Knapt u zo'n huis op, dan droogt u een muur die zelf al vocht vasthoudt. De technieker meet daarom **welk deel bouwvocht is** en welk deel uit de muur zelf komt. Zo weet u wat een droger kan oplossen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de renovatie van een villa met nieuwe chape en vloerverwarming**: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor een grote villa met een open leefruimte of een uitbreiding: 110 liter per dag, met een bereik tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast na het gieten gericht over de nieuwe chape, **zodat de vloer gelijkmatig droogt** voordat de vloerder komt." },
      { key: "ttk170", waarom: "Voor één kamer in een stenen woning in Saint-Séverin of Villers-le-Temple: een compacte droger van 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
    ],
    levering: {
      kop: "Leveren in Nandrin: vlak achter Luik",
      alinea:
        "Nandrin ligt **net ten zuiden van Luik**, ongeveer anderhalf uur rijden vanuit Aartselaar over de E313. U kiest bij de reservatie een leverdatum, en we spreken het moment van levering met u af. De technieker plaatst de toestellen, stelt ze in en **meet het vocht bij de start**. Dat cijfer is uw vergelijkingspunt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een rit van drie uur",
      alinea:
        "Een enkele rit duurt ongeveer anderhalf uur, dus heen en terug bent u **zo'n drie uur onderweg**, als u de spits rond Luik en Antwerpen vermijdt. Voor één toestel kan dat, als u toch die kant op moet. Voor een villa met meerdere toestellen is **laten leveren eenvoudiger**.",
    },
    buren: ["neupre", "tinlot", "anthisnes", "engis"],
    faq: [
      {
        q: "Hoeveel bouwdrogers heb ik nodig voor een villa met vloerverwarming?",
        a: "Meestal één droger per bouwlaag, met een ventilator boven de nieuwe chape. Bij een open leefruimte of een grote uitbreiding kiest u eerder een droger van 110 liter per dag. Vul het volume, het materiaal en de laagdikte in de Calculator in, dan ziet u vooraf de pakketprijs.",
      },
      {
        q: "Mag de vloerverwarming aan terwijl de bouwdroger draait?",
        a: "Pas als de chape oud genoeg is en de opstookprocedure van de installateur het toelaat. Te vroeg en te hard opstoken kan de chape doen scheuren. Tot dan halen een droger en een ventilator al een eerste deel van het vocht uit de vloer. Volg het schema van uw installateur en laat de technieker meten.",
      },
      {
        q: "Komen jullie ook in Saint-Séverin, Villers-le-Temple en Yernée-Fraineux?",
        a: "Ja, dat zijn deelgemeenten van Nandrin en we leveren er zoals in de rest van de gemeente, ook in de gehuchten op het plateau. Geef bij de reservatie het volledige adres en beschrijf de toegang tot de werf, dan plant de technieker de rit daarop.",
      },
      {
        q: "Hoe lang blijft een bouwdroger staan na een renovatie van een villa?",
        a: "Dat bepaalt de meting, niet de kalender. Pleisterwerk in een verwarmde woning droogt sneller dan een dikke chape, en de laagdikte speelt sterk mee. De technieker meet bij de plaatsing en bij de ophaling. Is het materiaal dan nog te nat, dan bespreken we of de toestellen langer blijven.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "anthisnes",
    title: "Bouwdroger huren Anthisnes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Anthisnes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Anthisnes",
    kicker: "Provincie Luik · Condroz boven de Ourthe",
    rit: { afstand: "circa 145 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Anthisnes ligt **op de Condroz, boven de vallei van de Ourthe**, tussen Esneux en Ouffet. De gemeente telt vier dorpen: **Anthisnes, Hody, Tavier en Villers-aux-Tours**. In Anthisnes zelf staat **de Avouerie**, een middeleeuwse woontoren, en de dorpen zijn grotendeels in **grijze natuursteen** gebouwd.",
      "Anthisnes is **een landbouwgemeente** met veel grote hoeves rond een binnenplaats. Waar het boerenbedrijf stopt, wordt zo'n hoeve vaak **opgesplitst in woningen of verbouwd tot gîte**. Aan de rand van de kernen staan ook recentere huizen. Vanuit Aartselaar rijden we in ruim anderhalf uur naar Anthisnes.",
    ],
    bouw: {
      kop: "Hoeves rond een binnenplaats die tot woningen verbouwd worden",
      alineas: [
        "**Verbouwt u een vierkantshoeve tot woningen of een gîte**, dan pakt u stallen, schuren en het woonhuis in één werf aan. Er komen nieuwe vloeren, binnenmuren en pleister in **gebouwen met dikke stenen muren** die zelf al vocht vasthouden. Zet per woning of per vleugel een droger, dan houdt u overzicht.",
        "**Een gîte heeft een vaste openingsdatum**: de eerste gasten hebben geboekt, en een kamer die nog vochtig ruikt is een slechte start. Plan **de laatste meting** daarom op een moment dat er nog tijd is om bij te sturen. Op het plateau koelt een leeg gebouw in de winter snel af. Een kachel houdt de temperatuur dan hoog genoeg voor de droger.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning of vleugel van een hoeve in verbouwing**: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "Voor de kamers van een gîte die u een voor een afwerkt: een compacte droger van 50 liter per dag die u **van kamer naar kamer verplaatst**." },
      { key: "teddh30", waarom: "Een pas verbouwde stal of schuur heeft nog geen verwarming. **Deze kachel brengt de ruimte boven 15 °C**, zodat de droger ernaast goed werkt. Ze vraagt krachtstroom (400 V)." },
      { key: "ttv4500", waarom: "In een lange stal met dikke muren zet deze ventilator de lucht in beweging, zodat het vocht niet in de hoeken blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Anthisnes: op afspraak, ook op een hoeve",
      alinea:
        "We rijden **via Luik en het Ourthedal** naar Anthisnes, ruim anderhalf uur vanuit Aartselaar. Bij de reservatie legt u de leverdatum vast, en de levering zelf gebeurt op afspraak. Gaat het om een hoeve met meerdere woningen, **vermeld dan welke delen moeten drogen**. De technieker verdeelt de toestellen per vleugel en meet elk deel bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Anthisnes past zelden",
      alinea:
        "Met ruim anderhalf uur per richting bent u heen en terug **ruim drie uur onderweg** naar ons afhaalpunt in Aartselaar. Voor een hoeve hebt u bovendien meerdere toestellen nodig, en die passen niet samen in een personenwagen. **Laat ons leveren**: plaatsing en ophaling horen bij het droogpakket.",
    },
    buren: ["esneux", "comblain-au-pont", "ouffet", "nandrin"],
    faq: [
      {
        q: "We verbouwen een hoeve tot gîte. Wanneer moet de bouwdroger weg zijn?",
        a: "Plan de ophaling minstens een week voor de eerste gasten. Dan hebt u een laatste meting en nog tijd om bij te sturen als één kamer achterloopt. Gasten merken een vochtige geur meteen op. Vermeld uw openingsdatum bij de reservatie, dan plannen we daarop.",
      },
      {
        q: "Kan ik één toestel van kamer naar kamer verplaatsen?",
        a: "Ja, een compacte droger staat op wielen en rolt u zelf naar de volgende kamer. Dat werkt goed bij een gîte die kamer per kamer klaar komt. Voor een volledige verdieping met verse chape droogt u beter alle ruimtes tegelijk, anders trekt het vocht van de ene kamer naar de andere.",
      },
      {
        q: "Werken jullie in Hody, Tavier en Villers-aux-Tours?",
        a: "Ja, we leveren in alle vier dorpen van Anthisnes. Ligt de hoeve aan een veldweg of achter een binnenplaats met kasseien, vermeld dat dan bij de reservatie. De technieker neemt in dat geval een steekkar mee om de toestellen tot in de juiste ruimte te brengen.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een hoeve met drie woningen?",
        a: "Reken op één droger per woning, met een kachel in de delen die nog geen verwarming hebben. Het juiste aantal hangt af van het volume en van de laagdikte van chape en pleister. In de Calculator ziet u vooraf de pakketprijs, met levering en twee metingen inbegrepen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ferrieres",
    title: "Bouwdroger huren Ferrières, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ferrières? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ferrières",
    kicker: "Provincie Luik · tussen Ourthe en Ardennen",
    rit: { afstand: "circa 165 km", tijd: "ongeveer een uur en drie kwartier" },
    intro: [
      "Ferrières ligt **op de overgang van de Condroz naar de Ardennen**, ten oosten van de Ourthe. Bij de gemeente horen **Ferrières, My, Vieuxville, Werbomont en Xhoris**. **Vieuxville** ligt in het Ourthedal, aan de voet van de **burchtruïne van Logne**. **Werbomont** ligt hoog op het plateau, op een kruispunt van wegen naar de Ardennen.",
      "De gemeente is **bosrijk en landelijk**. Naast dorpshuizen en hoeves in steen staan er **tweede verblijven en vakantiewoningen**. Op het plateau is het klimaat ruwer en natter dan in het dal, en dat merkt u vooral in huizen die een deel van het jaar leeg staan. De rit vanuit Aartselaar duurt ongeveer een uur en drie kwartier.",
    ],
    bouw: {
      kop: "Vakantiewoningen op het plateau en huizen in het Ourthedal",
      alineas: [
        "**Een vakantiewoning in Werbomont of My** staat in de winter vaak weken onverwarmd. Op het plateau is het kouder en natter dan in Vlaanderen, en in een koud huis slaat vocht neer op muren, plafonds en in kasten. Wie in het voorjaar terugkomt, vindt soms **schimmel achter de kast**. Met een droger en een kachel brengt u het huis weer op peil.",
        "**In Vieuxville en langs de Ourthe** staan huizen dicht bij de rivier, en na hoog water kan een kelder of gelijkvloers nat staan. **Eerst moet het water weg, dan volgt het drogen.** De technieker meet bij de plaatsing hoe ver het vocht in de muren zit en kiest daarop de combinatie van droger en ventilator.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een vakantiewoning die maanden koud stond**: deze adsorptiedroger neemt ook bij lage temperatuur vocht op." },
      { key: "teddh20", waarom: "Brengt een onverwarmd huis op het plateau eerst boven 15 °C, zodat een condensdroger ernaast goed werkt. Deze kachel van 20 kW vraagt een aansluiting op 400 V." },
      { key: "ttk650", waarom: "**Na wateroverlast in een huis langs de Ourthe**: met 110 liter per dag haalt hij het meeste vocht weg voordat het dieper in de muren trekt." },
      { key: "radiaal2250", waarom: "Blaast gericht over een natte keldervloer en in de hoeken, waar het water na een overstroming het langst blijft zitten." },
    ],
    levering: {
      kop: "Leveren in Ferrières: via Luik en het Ourthedal",
      alinea:
        "De rit vanuit Aartselaar duurt **ongeveer een uur en drie kwartier**, via Luik en het Ourthedal. U duidt bij de reservatie een leverdatum aan, waarna we het tijdstip op afspraak regelen. Gaat het om een vakantiewoning, **laat ons dan weten wie de sleutel heeft**. Na de plaatsing hoeft u er niet meer bij te zijn tot we de toestellen komen ophalen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, op weg naar uw vakantiewoning",
      alinea:
        "Rijdt u vanuit Vlaanderen toch naar uw tweede verblijf in Ferrières, dan kunt u **een toestel meenemen op de heenweg**. Ons afhaalpunt ligt in Aartselaar aan de A12, ongeveer een uur en drie kwartier van Ferrières. Vervoer de droger rechtop. Bij waterschade langs de Ourthe is leveren de betere keuze.",
    },
    buren: ["hamoir", "aywaille", "durbuy", "manhay"],
    faq: [
      {
        q: "Hoe voorkom ik schimmel in mijn vakantiewoning in Werbomont?",
        a: "Laat het huis in de winter niet volledig afkoelen en verlucht het af en toe. Is er toch vocht neergeslagen, laat dan een kachel en een droger een week of twee draaien met de ramen dicht. Haal kleren en textiel uit de kasten, zodat die mee kunnen drogen.",
      },
      {
        q: "Onze kelder in Vieuxville stond onder water. Wanneer kan de droger komen?",
        a: "Zodra het staande water en het slib weg zijn. Een droger haalt het water uit de vloer en de onderkant van de muren; een plas verwijdert u eerst met een pomp of een waterzuiger. Vermeld bij de reservatie hoe hoog het water stond, dan neemt de technieker de juiste toestellen mee.",
      },
      {
        q: "Kunnen jullie leveren als ik niet in Ferrières ben?",
        a: "Ja, als iemand de deur kan openen: een buur, de beheerder van het vakantiepark of een aannemer. Geef bij de reservatie door wie dat is, dan spreken we de levering met die persoon af. De technieker toont hoe het toestel werkt en laat een contactnummer achter.",
      },
      {
        q: "Werkt een gewone bouwdroger in een koud huis in de Ardennen?",
        a: "Een condensdroger verliest onder 15 °C rendement. In een onverwarmd huis op het plateau zetten we er dus een kachel bij, of kiezen we een adsorptiedroger die ook in de kou werkt. De technieker meet de temperatuur bij de plaatsing en stemt de opstelling daarop af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hamoir",
    title: "Bouwdroger huren Hamoir, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hamoir? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hamoir",
    kicker: "Provincie Luik · een dorp aan de Ourthe",
    rit: { afstand: "circa 160 km", tijd: "ongeveer een uur en drie kwartier" },
    intro: [
      "Hamoir ligt **aan de Ourthe**, tussen Comblain-au-Pont en Durbuy. De rivier stroomt door de dorpskern, en ook **Comblain-la-Tour** ligt aan het water. Hamoir en Comblain-la-Tour hebben elk **een station aan de spoorlijn langs de Ourthe**, van Luik naar Marloie.",
      "Het dal is hier **smal en bebost**, met woningen op de oever en **huizen die tegen de helling opklimmen**. Op het plateau erboven, rond Filot, begint de landelijke Condroz. De Ourthe trekt kajakkers en wandelaars, en Hamoir heeft dan ook **campings en vakantiewoningen**. Vanuit Aartselaar rijden we er in ongeveer een uur en drie kwartier naartoe.",
    ],
    bouw: {
      kop: "Huizen aan de rivier en huizen tegen de helling",
      alineas: [
        "**Wie aan de Ourthe woont**, weet dat de rivier na zware regen hoog kan komen. Een kelder of gelijkvloers die onder water stond, moet na het opruimen **grondig drogen voordat er opnieuw gepleisterd of betegeld wordt**. Werkt u te vroeg af, dan sluit u het vocht op. Enkele maanden later komt de pleister los of liggen de tegels hol.",
        "**Op de hellingen van het dal** staan stenen woningen met de achtergevel tegen de berg. Aan die kant zitten aarde en rots tegen de muur, en na een natte periode trekt dat vocht naar binnen. Na een renovatie meet de technieker **welk deel bouwvocht is en welk deel uit de helling komt**. Zo weet u wat een droger hier kan oplossen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na hoog water in een kelder of gelijkvloers aan de Ourthe**: 110 liter per dag en een bereik tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht over een natte vloer en langs de plinten, **waar het water na een overstroming het langst blijft zitten**." },
      { key: "revolution", waarom: "Voor een koude kamer aan de bergkant van een huis tegen de helling: deze adsorptiedroger werkt ook in ruimtes die nooit warm worden." },
      { key: "ttk350", waarom: "Voor de renovatie van een stenen woning in Filot of Comblain-la-Tour: 70 liter per dag voor nieuwe pleister en chape, in ruimtes tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Hamoir: door het Ourthedal",
      alinea:
        "We rijden **via Luik en het Ourthedal** naar Hamoir, ongeveer een uur en drie kwartier vanuit Aartselaar. U kiest bij de reservatie een leverdatum, en we leveren op afspraak. Gaat het om waterschade, **vermeld dan hoe hoog het water stond** en welke ruimtes geraakt zijn. Dan brengt de technieker in één rit de juiste toestellen mee.",
    },
    afhalen: {
      kop: "Afhalen vanuit Hamoir: zo'n drie en een half uur heen en terug",
      alinea:
        "Met ongeveer een uur en drie kwartier per richting kost een retourrit naar Aartselaar u **zo'n drie en een half uur**. Na waterschade besteedt u die tijd liever aan het opruimen. **Laat ons leveren**: de technieker plaatst de toestellen, meet bij de start en haalt ze op zodra de meting goed is.",
    },
    buren: ["comblain-au-pont", "ferrieres", "durbuy", "ouffet"],
    faq: [
      {
        q: "De Ourthe stond in mijn gelijkvloers. Hoe lang moet het drogen voor ik opnieuw tegel?",
        a: "Dat hangt af van hoe lang het water stond en hoe diep het in de muren trok. Bij oude stenen muren gaat het om weken, niet om dagen. Tegel of pleister pas als de meting het toelaat. De technieker meet bij de start en bij de ophaling, zodat u een cijfer hebt voor de aannemer.",
      },
      {
        q: "Komt het vocht in mijn huis tegen de helling uit de berg of van de verbouwing?",
        a: "Dat ziet u niet altijd, maar u kunt het meten. Bouwvocht neemt af zolang de droger draait, terwijl water uit de helling na elke regenbui terugkomt. Twee metingen, bij de plaatsing en bij de ophaling, tonen dat verschil. Hij zegt u eerlijk of een droger het probleem oplost of dat er aan de buitenkant iets moet gebeuren.",
      },
      {
        q: "Leveren jullie ook in Comblain-la-Tour en Filot?",
        a: "Ja, dat zijn deelgemeenten van Hamoir en we leveren er net als in de rest van de gemeente. Filot ligt hoger op het plateau, Comblain-la-Tour in het dal. Geef het volledige adres bij de reservatie, dan plant de technieker de rit en weet hij of hij tot aan de deur kan rijden.",
      },
      {
        q: "Kan een bouwdroger in een vakantiewoning bij de Ourthe blijven draaien zonder toezicht?",
        a: "Ja. De technieker sluit standaard een condensslang aan, zodat niemand een reservoir moet legen, en de ingebouwde hygrostaat schakelt terug zodra de lucht droog genoeg is. Vermeld bij de reservatie dat er niemand ter plaatse is, dan zoekt hij een afvoer waar de slang veilig in kan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "verviers",
    title: "Bouwdroger huren Verviers, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Verviers? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Verviers",
    kicker: "Luik · de wolstad aan de Vesdre",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Verviers werd in de negentiende eeuw **de wolstad van het land**. Het zachte water van de Vesdre was geschikt om wol te wassen, en langs de rivier kwamen spinnerijen, wasserijen en weverijen. Veel van die fabrieksgebouwen staan er nog en krijgen een nieuwe bestemming als lofts of kantoren.",
      "Rond de oude kern klimmen de straten steil de hellingen op, naar **Heusy, Stembert, Ensival en Lambermont**. In juli 2021 trof het hoogwater van de Vesdre veel woningen in de lage wijken. Vanuit ons magazijn in Aartselaar rijden we ruim anderhalf uur naar Verviers.",
    ],
    bouw: {
      kop: "Fabriekshallen, hellingwoningen en kelders bij de rivier",
      alineas: [
        "**Een wolfabriek ombouwen tot lofts** betekent dikke bakstenen gevels, betonvloeren met een nieuwe chape en een volledig nieuwe binnenafwerking. De volumes zijn groot en de plafonds hoog, dus één compact toestel per verdieping volstaat niet. De technieker deelt de ruimte op in droogzones en zet per zone de juiste capaciteit.",
        "**Op de helling** ligt de achtergevel van een rijhuis vaak half in de grond. Regenwater dat de helling afloopt, drukt tegen die muur, en dat is een ander probleem dan bouwvocht. In de woningen die in 2021 onder water stonden, zitten muren en vloeren soms nog tot in de kern nat. Die moeten uitdrogen voor er opnieuw wordt afgewerkt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verdieping in een omgebouwde wolfabriek**: 110 liter per dag en een bereik tot ongeveer 600 m³, afgestemd op hoge plafonds en open plateaus." },
      { key: "ttv4500", waarom: "In een fabriekshal blijft vochtige lucht in de hoeken hangen. Deze ventilator verplaatst **4 500 m³ lucht per uur**, zodat de droger de hele ruimte bereikt." },
      { key: "ttk350", waarom: "**Voor een rijhuis tegen de helling**, per bouwlaag: 70 liter per dag, voldoende voor een gelijkvloers met nieuwe pleister of chape." },
      { key: "revolution", waarom: "**Voor een koude kelder tegen de helling**, waar een condensdroger weinig rendement haalt: deze adsorptiedroger blijft ook bij lage temperatuur vocht onttrekken." },
    ],
    levering: {
      kop: "Leveren in Verviers: over de E40 tot in de vallei",
      alinea:
        "Vanuit Aartselaar rijden we ruim anderhalf uur, **over de E313 en de E40**, tot aan de afrit naar Verviers. U kiest bij de reservatie een leverdatum, en het uur spreken we met u af. In het centrum zijn de straten steil en smal. Laat vooraf weten of de technieker voor de deur kan stoppen, dan neemt hij een steekwagen mee voor de laatste meters.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim drie uur heen en terug",
      alinea:
        "Ons afhaalpunt ligt ruim anderhalf uur rijden van Verviers. U bent dus **heen en terug ruim drie uur** onderweg, zowel bij het halen als bij het terugbrengen. Voor een fabrieksloft met meerdere toestellen is dat geen optie. Kiest u voor levering, dan plaatst de technieker de toestellen en meet hij het vocht in muur en vloer.",
    },
    buren: ["dison", "pepinster", "limbourg", "jalhay"],
    faq: [
      {
        q: "Kunnen jullie een loft in een oude wolfabriek drogen?",
        a: "Ja. Door de grote volumes en hoge plafonds plaatsen we daar meestal per zone een zware condensdroger met een ventilator, in plaats van één toestel voor de hele ruimte. Geef bij de reservatie de oppervlakte en de plafondhoogte door, dan stellen we de combinatie vooraf samen.",
      },
      {
        q: "Onze woning stond in 2021 onder water. Heeft drogen nu nog zin?",
        a: "Vaak wel. Muren die toen tot in de kern nat werden en daarna snel zijn afgewerkt, kunnen nog vocht bevatten dat bij een nieuwe renovatie vrijkomt. De technieker meet bij de plaatsing hoeveel vocht er nog in muur en vloer zit, zodat u weet of een droger hier helpt.",
      },
      {
        q: "Komt het vocht in mijn hellingwoning van binnen of van buiten?",
        a: "Dat zoekt de technieker eerst uit. Gaat het om bouwvocht uit pleister of chape, dan haalt een droger het weg. Drukt water van de helling door de achtermuur, dan houdt een droger de ruimte bruikbaar, maar de oorzaak blijft. Daarvoor is drainage of een afdichting aan de buitenkant nodig.",
      },
      {
        q: "Leveren jullie ook in Heusy, Stembert en Ensival?",
        a: "Ja, we leveren in alle deelgemeenten van Verviers, ook in de wijken hoog boven de vallei. Vermeld bij de reservatie het volledige adres en of de straat steil is, dan houdt de technieker daar rekening mee bij het laden en lossen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dison",
    title: "Bouwdroger huren Dison, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dison? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dison",
    kicker: "Luik · textielgemeente naast Verviers",
    rit: { afstand: "circa 148 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Dison sluit naadloos aan op Verviers en deelt er ook de geschiedenis mee. **Wolwasserijen en textielfabrieken** bepaalden hier lang het werk, en rond die bedrijven verrezen straten vol arbeiderswoningen op de hellingen.",
      "De deelgemeente **Andrimont** ligt hoger, richting het plateau van Herve. Daar staan meer verkavelingen en gezinswoningen tussen weiden en hagen. Vanuit Aartselaar rijden we ongeveer anderhalf uur naar Dison.",
    ],
    bouw: {
      kop: "Arbeiderswoningen in de vallei, verkavelingen op de rand",
      alineas: [
        "**Een arbeiderswoning in Dison** is smal, gebouwd in baksteen of breuksteen, met een kleine kelder en vaak een achterbouw tegen de helling. Bij een grondige renovatie komen er een nieuwe chape, nieuw pleisterwerk en isolatie bij. In zo'n kleine woning raakt de lucht snel verzadigd, en dan droogt niets meer zonder een droger die het vocht afvoert.",
        "**In Andrimont** gaat het vaker om uitbreidingen en energierenovaties: een aanbouw, een betere isolatie, nieuwe ramen. Een goed geïsoleerde woning ververst minder lucht, waardoor het water uit een nieuwe chape niet meer vanzelf langs kieren verdwijnt. Met een bouwdroger blijft de planning van de vloerder haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smalle arbeiderswoning**: compact, 50 liter per dag en 0,75 kW op een standaard stopcontact." },
      { key: "ttk350", waarom: "**Voor een nieuwe aanbouw of een volledig gelijkvloers** in Andrimont: 70 liter per dag voor verse chape en pleister." },
      { key: "teddh20", waarom: "**Voor een onverwarmde winterwerf**: deze kachel van 20 kW brengt de ruimte op een temperatuur waarbij een condensdroger rendeert. Hij vraagt een 400 V-aansluiting." },
      { key: "radiaal2250", waarom: "**Laag over een nieuwe chape gericht** blaast hij de vochtige luchtlaag van de vloer weg, zodat die gelijkmatiger droogt." },
    ],
    levering: {
      kop: "Leveren in Dison: dezelfde rit als naar Verviers",
      alinea:
        "We bereiken Dison **via de E40 en de afrit bij Verviers**, in ongeveer anderhalf uur. Levering gebeurt op afspraak, op de leverdatum die u bij de reservatie kiest. De technieker plaatst de toestellen per ruimte, legt de afvoerslang naar een afvoerpunt en noteert de beginwaarden van muur en vloer.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een lange dag",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ongeveer anderhalf uur rijden van Dison, dus **ongeveer drie uur heen en terug**. Een droger moet bovendien rechtop vervoerd worden. Moet u toch in de buurt van Antwerpen zijn, dan kan afhalen, maar meestal is levering de logische keuze.",
    },
    buren: ["verviers", "limbourg", "thimister-clermont"],
    faq: [
      {
        q: "Past een bouwdroger in een smalle arbeiderswoning?",
        a: "Ja. De kleinste droger is compact en draait op een standaard stopcontact, dus hij past door een smalle gang en over een steile trap. Is het huis klein, dan volstaat vaak één toestel dat we na een tijd naar een andere verdieping verplaatsen.",
      },
      {
        q: "Waarom droogt mijn nieuwe chape trager sinds de renovatie?",
        a: "Een goed geïsoleerde woning met nieuwe ramen ververst veel minder lucht. Het water uit de chape blijft dan in de ruimte hangen, tot de lucht verzadigd is. Een droger onttrekt dat vocht aan de lucht en voert het af via een slang of een opvangbak.",
      },
      {
        q: "Rijden jullie ook naar Andrimont?",
        a: "Ja, Andrimont hoort bij Dison en we leveren er op dezelfde manier, ook in de wijken richting het plateau. Liggen er werken in de straat of is de toegang beperkt, meld dat dan bij de reservatie. De technieker kiest dan vooraf waar hij laadt en lost.",
      },
      {
        q: "Is een kachel nodig bij een winterwerf?",
        a: "Als de ruimte onder vijftien graden blijft, wel. Een condensdroger verliest bij lage temperatuur veel rendement. De bouwkachel brengt de werf eerst op temperatuur, daarna werkt de droger veel sneller. De technieker beoordeelt ter plaatse of het nodig is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "herve",
    title: "Bouwdroger huren Herve, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Herve? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Herve",
    kicker: "Luik · het hart van het Land van Herve",
    rit: { afstand: "circa 140 km", tijd: "ruim een uur" },
    intro: [
      "Herve geeft zijn naam aan **een streek en een kaas**. Het Land van Herve is een golvend plateau van weiden, hagen en hoogstamboomgaarden, bekend om de Hervekaas en de stroop. Het stadje ligt midden in dat landschap, op ruim een uur rijden van ons magazijn in Aartselaar.",
      "Tot de gemeente horen onder meer **Battice, Bolland, Charneux en Xhendelesse**. Bij Battice kruisen de E40 en de E42 elkaar. Rond dat knooppunt liggen landbouwbedrijven, bedrijvenzones en nieuwe woonwijken dicht bij elkaar.",
    ],
    bouw: {
      kop: "Hoeves in baksteen en nieuwbouw in de verkavelingen",
      alineas: [
        "**De typische hoeve van het Land van Herve** is van rode baksteen, met kalkstenen omlijstingen en vaak een binnenplaats. Wie zo'n hoeve tot woning verbouwt, legt nieuwe vloeren in stallen en schuren die nooit voor bewoning bedoeld waren. Er zit geen vochtscherm onder, dus het vocht komt tegelijk van onderen en uit de dikke muren.",
        "**Een nieuwbouw in een verkaveling** bij Battice of Herve staat vaak een tijd open voor het dak dicht is. Metselwerk en vloerplaten nemen in die periode veel regenwater op. Zet u een droger zodra de schil gesloten is, dan kan de pleisteraar sneller beginnen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde stal of schuur**: 110 liter per dag voor een grote, open ruimte met nieuwe vloer en dikke bakstenen muren." },
      { key: "ttv4500", waarom: "**Tegen de dikke gevelmuur van een hoeve** doorbreekt hij de verzadigde luchtlaag, zodat het vocht uit de baksteen kan blijven komen." },
      { key: "ttk350", waarom: "**Voor een nieuwbouw in een verkaveling** bij Battice of Herve: 70 liter per dag om de ruwbouw klaar te krijgen voor de afwerking." },
      { key: "teddh30", waarom: "Een hoeve op het plateau koelt in de winter sterk af. **Deze kachel van 30 kW** brengt een grote ruimte op temperatuur en vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Herve: vlak bij het knooppunt van Battice",
      alinea:
        "Herve ligt **vlak bij het knooppunt van Battice**, op ruim een uur rijden. U kiest bij de reservatie een leverdatum, en we spreken het uur van levering met u af. Ligt de hoeve aan een smalle landweg, laat dan weten waar een bestelwagen kan keren. De technieker plaatst de toestellen en legt zelf de afvoer.",
    },
    afhalen: {
      kop: "Zelf afhalen: ruim twee uur heen en terug",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ruim een uur rijden van Herve, dus u bent **ruim twee uur onderweg** voor elke rit heen en terug. Bij een hoeveverbouwing gaat het meestal om meerdere toestellen, en die passen zelden in één wagen. Laat ze dan liever leveren en ophalen.",
    },
    buren: ["soumagne", "olne", "thimister-clermont", "aubel"],
    faq: [
      {
        q: "Hoe droogt u een stal die tot woning verbouwd wordt?",
        a: "Met een zware droger, een ventilator en wat geduld. Een oude stal heeft geen vochtscherm onder de vloer, en de dikke muren namen jarenlang vocht op. De technieker meet bij de start waar het vocht zit en stemt de opstelling daarop af, zodat vloer en pleisterwerk droog genoeg worden voor de afwerking.",
      },
      {
        q: "Wanneer zet ik een droger in een nieuwbouw?",
        a: "Zodra het dak dicht is en de ramen erin zitten. Vroeger heeft weinig zin, want dan droogt u de buitenlucht. Vanaf dat moment haalt een droger het regenwater uit metselwerk en vloerplaten, zodat de pleisteraar op een drogere ondergrond begint.",
      },
      {
        q: "Leveren jullie op een afgelegen hoeve bij Charneux of Bolland?",
        a: "Ja. Geef het volledige adres door en vermeld of de hoeve aan een smalle weg of een veldweg ligt. Dan weet de technieker vooraf waar hij kan stoppen en hoe ver de toestellen gedragen moeten worden.",
      },
      {
        q: "Mijn aannemer is Franstalig. Kan hij jullie ook contacteren?",
        a: "Ja. De reservatie en de bevestiging verlopen in het Nederlands, maar uw aannemer of vloerder kan ons ook zelf bereiken. Vragen in het Frans? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aubel",
    title: "Bouwdroger huren Aubel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aubel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aubel",
    kicker: "Luik · plateaudorp aan de grens met Voeren",
    rit: { afstand: "circa 145 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Aubel ligt in het noorden van het Land van Herve, met **Voeren** net over de gemeentegrens. Het is een landelijke gemeente van weiden, hoogstamboomgaarden en verspreide hoeves, bekend om haar stroop en om **de abdij van Val-Dieu** in de vallei van de Berwinne.",
      "Rond de markt staan bakstenen huizen dicht bij elkaar. Daarbuiten vindt u vooral boerderijen, omgebouwde hoeves en nieuwere woningen langs de wegen naar de buurdorpen. We rijden ongeveer anderhalf uur van Aartselaar naar Aubel.",
    ],
    bouw: {
      kop: "Omgebouwde hoeves en een koude winter op het plateau",
      alineas: [
        "**Een hoeve in Aubel** heeft vaak een woonhuis, een stal en een schuur onder één dak of rond een binnenkoer. Bij een verbouwing komen er nieuwe vloeren, nieuw pleisterwerk en soms een tweede wooneenheid bij. Dat brengt veel bouwvocht in een gebouw met dikke, koude muren, en die muren geven hun vocht pas af als de lucht ernaast droog is en beweegt.",
        "**Op het plateau is de winter kouder** en winderiger dan in de valleien. Een onverwarmde werf blijft dan lang onder de temperatuur waarbij een condensdroger goed werkt. De technieker meet bij de plaatsing de temperatuur en zet er zo nodig een bouwkachel bij.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve met woonhuis en stal onder één dak**: 110 liter per dag, berekend op veel bouwvocht tegelijk." },
      { key: "teddh30", waarom: "**Voor een onverwarmde ruimte in de winter**: deze elektrische bouwkachel van 30 kW brengt de werf op temperatuur voor de droger. Reken op een 400 V-aansluiting." },
      { key: "ttv4500", waarom: "In een schuur met een hoge nok blijft vochtige lucht in de hoeken hangen. **Deze ventilator houdt ze in beweging**, zodat de droger de hele ruimte bereikt." },
      { key: "ttk170", waarom: "**Voor één verbouwde kamer of een badkamer** in een woning bij de markt: compact en aan te sluiten op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Aubel: via de E40 en de landwegen",
      alinea:
        "We rijden **via de E313 en de E40** en het laatste stuk over de landwegen, samen ongeveer anderhalf uur. U kiest een leverdatum bij de reservatie en we leveren op afspraak. Ligt de hoeve aan een smalle weg of achter een erf, zeg dan waar de bestelwagen kan staan. De technieker brengt alles binnen, plaatst per ruimte en noteert de vochtwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: drie uur rijden",
      alinea:
        "Ons afhaalpunt ligt ongeveer anderhalf uur van Aubel, dus **ongeveer drie uur heen en terug**. Een droger, een ventilator en een kachel samen passen bovendien niet in een gewone wagen. Bij een hoeveverbouwing is levering en ophaling de praktische keuze.",
    },
    buren: ["voeren", "plombieres", "thimister-clermont", "herve"],
    faq: [
      {
        q: "Werkt een bouwdroger in een koude hoeve in de winter?",
        a: "Alleen als de ruimte warm genoeg is. Onder vijftien graden verliest een condensdroger veel rendement, en een oude hoeve op het plateau haalt in de winter vaak niet meer. Dan zetten we er een bouwkachel bij, of kiezen we een adsorptiedroger als verwarmen niet lukt.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een stal die woning wordt?",
        a: "Dat hangt af van het volume en van wat er nat is: alleen de chape, of ook pleisterwerk en muren. Geef bij de reservatie de oppervlakte en de hoogte door, dan stellen we een combinatie voor. De technieker controleert ter plaatse of die volstaat.",
      },
      {
        q: "Leveren jullie ook aan de kant van Voeren en Val-Dieu?",
        a: "Ja. We rijden naar heel Aubel, ook naar de hoeves richting Voeren en in de vallei bij Val-Dieu. Vermeld bij een afgelegen adres of de toegang langs een veldweg loopt, zodat de technieker weet wat hem te wachten staat.",
      },
      {
        q: "Kan de droger blijven draaien terwijl de vakmannen verder werken?",
        a: "Ja, de toestellen draaien door terwijl er gewerkt wordt. Spreek met de aannemer af dat de ramen zoveel mogelijk dicht blijven, anders droogt het toestel de buitenlucht. De afvoerslang leggen we zo dat niemand erover struikelt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "thimister-clermont",
    title: "Bouwdroger huren Thimister-Clermont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Thimister-Clermont? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Thimister-Clermont",
    kicker: "Luik · twee dorpen op het plateau van Herve",
    rit: { afstand: "circa 145 km", tijd: "ruim een uur" },
    intro: [
      "Thimister-Clermont bestaat uit **twee dorpen op het plateau**, Thimister en Clermont-sur-Berwinne, met Froidthier en enkele gehuchten erbij. De gemeente ligt midden in het Land van Herve, tussen boomgaarden, weiden en de beek waaraan Clermont zijn volledige naam dankt.",
      "**Clermont heeft een oude dorpskern** met huizen in baksteen en kalksteen rond de kerk. In Thimister en Froidthier staan oude hoeves naast nieuwe gezinswoningen. Vanuit Aartselaar zijn we er in ruim een uur.",
    ],
    bouw: {
      kop: "Dorpshuizen in baksteen en kalksteen, en nieuwbouw ertussen",
      alineas: [
        "**Een dorpshuis in Clermont** combineert vaak baksteen met kalkstenen hoekstenen en dorpels, en de muren zijn met kalkmortel gemetseld. Kalkmortel neemt vocht op en geeft het traag weer af. Na nieuw pleisterwerk of een nieuwe vloer voelen zulke muren daardoor lang koud en klam aan. Een droger met een ventilator ernaast verkort die periode duidelijk.",
        "**Bij nieuwbouw in Thimister en Froidthier** draait alles om de planning. Chape, pleisterwerk en soms een gietvloer volgen elkaar snel op, en elke laag moet droog genoeg zijn voor de volgende. De technieker meet bij het ophalen, zodat de vloerder met een concreet cijfer kan werken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Thimister of Froidthier**: 70 liter per dag om chape en pleisterwerk volgens planning te laten drogen." },
      { key: "ttv4500", waarom: "**Bij kalkgemetselde muren in Clermont** blaast hij de natte luchtlaag weg, zodat het vocht uit de voegen kan blijven komen." },
      { key: "radiaal2250", waarom: "**Voor een vers gegoten vloer**: laag over het oppervlak gericht laat hij de vloer gelijkmatiger drogen, ook in de hoeken." },
      { key: "ttk170", waarom: "Voor één kamer of een badkamer in een oud dorpshuis: compact, **0,75 kW** en aan te sluiten op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Thimister-Clermont: tussen de E40 en de weiden",
      alinea:
        "We rijden **via de E313, de E40 en het knooppunt van Battice** naar Thimister-Clermont, in ruim een uur. U kiest een leverdatum bij de reservatie, en het precieze moment spreken we met u af. De technieker plaatst de toestellen, legt de afvoer naar een putje of gootsteen en noteert de beginwaarden van vloer en muur.",
    },
    afhalen: {
      kop: "Afhalen: tweeënhalf uur rijden voor een droger",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ruim een uur van Thimister-Clermont, zodat u **zo'n tweeënhalf uur** onderweg bent voor één rit heen en terug. Dat doet u twee keer: bij het halen en bij het terugbrengen. Bij levering komt de technieker naar u en meet hij ook bij het ophalen.",
    },
    buren: ["herve", "aubel", "dison", "limbourg"],
    faq: [
      {
        q: "Waarom voelt de muur van mijn oude dorpshuis klam aan na renovatie?",
        a: "Oude muren met kalkmortel nemen veel vocht op, en nieuw pleisterwerk voegt daar nog water aan toe. Dat vocht trekt traag naar het oppervlak. Een droger samen met een ventilator haalt het er sneller uit dan stoken en verluchten alleen.",
      },
      {
        q: "Mag ik over een gietvloer lopen terwijl hij droogt?",
        a: "Dat bepaalt de vloerder, niet de droger. Wij houden de lucht droog, zodat de vloer gelijkmatig uithardt en droogt. Zet de toestellen in overleg met de vloerder zo dat niemand over de verse vloer hoeft om ze te bereiken.",
      },
      {
        q: "Leveren jullie in Froidthier en de gehuchten van de gemeente?",
        a: "Ja, we leveren in de hele gemeente, ook in Froidthier en de kleinere gehuchten tussen de weiden. Geef het volledige adres door en eventueel een herkenningspunt, want op het platteland ligt een huisnummer soms ver van de weg.",
      },
      {
        q: "Hoe weet ik wanneer de chape droog genoeg is?",
        a: "Door te meten. De technieker noteert bij de plaatsing en bij het ophalen het vochtgehalte, zodat u een cijfer hebt voor de vloerder. Welke grenswaarde geldt, hangt af van het type chape en van de vloer die erop komt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "olne",
    title: "Bouwdroger huren Olne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Olne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Olne",
    kicker: "Luik · tussen de Vesdre en het plateau",
    rit: { afstand: "circa 140 km", tijd: "ruim een uur" },
    intro: [
      "Olne ligt op de helling tussen de **Vesdrevallei** en het plateau van Herve. Het oude dorp ligt rond de kerk, en daarbuiten liggen gehuchten zoals Saint-Hadelin tussen weiden en bossen. Vanuit Aartselaar rijden we er ruim een uur over.",
      "Veel woningen in Olne zijn oud en gebouwd in natuursteen of baksteen, **met volle muren zonder spouw**. Bovendien loopt het terrein bijna overal schuin af naar de vallei.",
    ],
    bouw: {
      kop: "Stenen huizen op een helling",
      alineas: [
        "**Een natuurstenen muur zonder spouw** is van binnen tot buiten één geheel. Vocht dat erin komt, zit in de hele dikte en kan zowel naar binnen als naar buiten verdampen. Na nieuw pleisterwerk of een lek duurt dat lang. Een droger houdt de binnenlucht droog, zodat het vocht naar binnen blijft trekken en wordt afgevoerd.",
        "**Door de helling** ligt de onderste verdieping vaak deels in de grond. Daar duikt vocht het eerst op, langs de bergmuur en in de vloer. De technieker gaat bij de plaatsing na of het om bouwvocht gaat dat een droger kan wegnemen, of om water dat van buiten blijft binnenkomen.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor de onderste verdieping in de helling**, die het hele jaar koel blijft: deze adsorptiedroger werkt door waar een condensdroger weinig rendement haalt." },
      { key: "ttv4500", waarom: "**Bij een natuurstenen muur zonder spouw** houdt hij de lucht langs het oppervlak in beweging, zodat het vocht uit de muur kan blijven komen." },
      { key: "ttk350", waarom: "**Voor een volledige renovatie** van een dorpswoning, per verdieping: 70 liter per dag voor nieuw pleisterwerk en nieuwe vloeren." },
      { key: "teddh20", waarom: "**Voor een kleinere, onverwarmde werf** in een oud stenen huis: 20 kW om de ruimte op werktemperatuur te brengen, op een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Olne: de laatste kilometers over de helling",
      alinea:
        "We rijden ruim een uur, **via de E313 en de E40**, en het laatste stuk over de wegen die van de vallei naar het plateau klimmen. De leverdatum kiest u bij de reservatie, en het uur spreken we met u af. Staat het huis aan een smalle straat zonder parkeerplaats, zeg dan vooraf waar de technieker kan laden en lossen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: zelden de moeite",
      alinea:
        "Olne ligt ruim een uur van ons afhaalpunt, dus u rijdt **meer dan twee uur heen en terug**. Een droger moet bovendien rechtop vervoerd worden, en dat lukt in een kleine wagen zelden. Laat ons liever leveren: dan meet de technieker meteen waar het vocht zit.",
    },
    buren: ["soumagne", "herve", "pepinster", "trooz"],
    faq: [
      {
        q: "Hoe lang duurt het drogen van een stenen muur zonder spouw?",
        a: "Langer dan bij een moderne spouwmuur, want het vocht zit in de hele dikte. Reken eerder op weken dan op dagen. Een droger met een ventilator bij de muur versnelt dat merkbaar, en de technieker meet bij het ophalen hoeveel vocht er nog in zit.",
      },
      {
        q: "Mijn benedenverdieping ligt half in de helling. Helpt een droger?",
        a: "Hij helpt tegen bouwvocht en tegen de vochtige lucht die zo'n verdieping aantrekt. Dringt er water door de bergmuur naar binnen, dan houdt hij de ruimte bruikbaar, maar de aanvoer stopt hij niet. Dat onderscheid maakt de technieker bij de plaatsing.",
      },
      {
        q: "Leveren jullie ook in Saint-Hadelin en de andere gehuchten?",
        a: "Ja, we leveren in heel Olne. In de gehuchten zijn de wegen smal en soms steil. Vermeld dat bij de reservatie, dan weet de technieker welk voertuig hij inzet en of hij een steekwagen meeneemt.",
      },
      {
        q: "Kan een droger draaien in een huis waar we nog wonen?",
        a: "Ja. De toestellen maken een gelijkmatig geruis, vergelijkbaar met een grote ventilator. Zet ze in de ruimte die gerenoveerd wordt en houd de deur dicht. Zo werkt de droger daar en blijft het in de rest van het huis rustig.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pepinster",
    title: "Bouwdroger huren Pepinster, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pepinster? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pepinster",
    kicker: "Luik · waar de Hoëgne in de Vesdre vloeit",
    rit: { afstand: "circa 145 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Pepinster ligt waar **de Hoëgne in de Vesdre vloeit**, in een smalle vallei tussen Verviers en Luik. Het centrum groeide rond spoorlijn, rivier en fabrieken, met rijen woningen dicht bij het water. Het hoogwater van juli 2021 trof het centrum zwaar, en in veel straten wordt nog altijd hersteld.",
      "Hoger liggen de deelgemeenten **Wegnez, Cornesse en Soiron**. Soiron is een oud dorp in natuursteen rond een kasteel, Wegnez en Cornesse zijn ruimer opgezet. Van Aartselaar naar Pepinster rijden we ruim anderhalf uur.",
    ],
    bouw: {
      kop: "Herstel in de vallei, renovatie op de hellingen",
      alineas: [
        "**In het centrum van Pepinster** gaat het vaak om woningen die na het water tot op de ruwbouw zijn gestript: pleisterwerk eraf, vloeren eruit. Zo'n muur moet tot in de kern droog zijn voor er opnieuw afgewerkt wordt, anders komt het vocht door het nieuwe pleisterwerk terug. Daarom meet de technieker bij de start en bij het ophalen.",
        "**In Soiron en Cornesse** worden vooral oude stenen huizen en hoeves gerenoveerd, met dikke muren zonder spouw en kelders tegen de helling. Daar komt het vocht van de renovatie zelf, en de koude, massieve muren geven het traag af.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een gestripte woning in het centrum**: 110 liter per dag om muren en vloeren uit te drogen die tot in de kern nat waren." },
      { key: "radiaal2250", waarom: "**Laag over een blootgelegde vloer** gericht haalt hij de vochtige lucht uit hoeken en voegen, waar water het langst blijft zitten." },
      { key: "ttv4500", waarom: "Voor de dikke stenen muren van Soiron: hij verhindert dat **de lucht langs de muur verzadigd** blijft hangen." },
      { key: "teddh30", waarom: "**In een woning zonder werkende verwarming** brengt deze kachel van 30 kW de ruimte op temperatuur. Daarvoor is krachtstroom nodig." },
    ],
    levering: {
      kop: "Leveren in Pepinster: de vallei in via de E40",
      alinea:
        "We rijden ruim anderhalf uur, **via de E40**, en dalen dan af naar de vallei. De leverdatum legt u vast bij de reservatie, het uur volgt in onderling overleg. Staan er in uw straat nog containers of werfhekken, zeg dan waar de technieker kan stoppen. Hij plaatst de toestellen, meet muren en vloeren en noteert de waarden.",
    },
    afhalen: {
      kop: "Afhalen kan, maar herstelwerk vraagt meerdere toestellen",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ruim anderhalf uur rijden van Pepinster, dus **ruim drie uur heen en terug**. Voor een gestripte woning zijn meestal meerdere toestellen nodig, en die passen zelden samen in een personenwagen. Met levering spaart u die rit uit en krijgt u er een meting bij.",
    },
    buren: ["verviers", "theux", "olne", "trooz"],
    faq: [
      {
        q: "Hoe weet ik of de muren na het water droog genoeg zijn om te pleisteren?",
        a: "Door te meten, niet door te voelen. Een muur kan aan het oppervlak droog lijken terwijl de kern nog nat is. De technieker meet bij de start en bij het ophalen, en u kunt die waarden doorgeven aan de pleisteraar.",
      },
      {
        q: "Kunnen jullie toestellen leveren in een woning zonder werkende verwarming?",
        a: "Ja, en dan zetten we er meestal een bouwkachel bij. Een condensdroger heeft warmte nodig om goed te werken. De technieker controleert of er een geschikte 400 V-aansluiting is voor de kachel en stemt de opstelling daarop af.",
      },
      {
        q: "Rijden jullie ook naar Soiron, Wegnez en Cornesse?",
        a: "Ja, we leveren in alle deelgemeenten van Pepinster, ook in de dorpen op de hellingen. In Soiron zijn de straatjes smal. Vermeld bij de reservatie of er voor de deur geladen kan worden.",
      },
      {
        q: "Waarom droogt een oud stenen huis in Soiron zo langzaam?",
        a: "De muren zijn massief en dik en hebben geen spouw. Het vocht van een renovatie trekt daar langzaam naar het oppervlak en verdwijnt pas als de lucht ernaast droog is. Een ventilator naast de droger versnelt dat merkbaar.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "limbourg",
    title: "Bouwdroger huren Limbourg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Limbourg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Limbourg",
    kicker: "Luik · oude hoofdstad van het hertogdom Limburg",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Limbourg ligt aan de Vesdre en was ooit **de hoofdstad van het hertogdom Limburg**. De oude bovenstad op een rots boven de rivier, met haar kerk en vestingmuren, herinnert daar nog aan. Vanuit Aartselaar rijden we ruim anderhalf uur naar Limbourg.",
      "Beneden in de vallei ligt **Dolhain**, waar de meeste inwoners wonen en waar spoor en weg langs de rivier lopen. Ook hier richtte het hoogwater van juli 2021 veel schade aan. Goé en Bilstain zijn dorpen tussen bos en weide.",
    ],
    bouw: {
      kop: "Een bovenstad op de rots en een benedenstad aan het water",
      alineas: [
        "**In de oude bovenstad** staan eeuwenoude huizen met dikke muren in natuursteen. Een renovatie gebeurt er vaak met kalkpleister en traditionele materialen, en **die drogen trager dan modern pleisterwerk**. Wie te vroeg afwerkt, krijgt vlekken of loskomende verf.",
        "**In Dolhain** staan de woningen dicht bij de Vesdre, met kelders en gelijkvloerse verdiepingen die bij hoogwater als eerste nat worden. Waar na 2021 gerenoveerd wordt, moeten muren en vloeren grondig uitdrogen voor de afwerking begint. De technieker meet bij de start hoeveel vocht er nog in zit.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning in Dolhain**, per verdieping: 70 liter per dag om muren en vloeren na herstelwerk uit te drogen." },
      { key: "revolution", waarom: "**Voor een koude, vochtige kelder dicht bij de Vesdre**: deze adsorptiedroger blijft werken waar een condensdroger weinig uithaalt." },
      { key: "ttv4500", waarom: "**Bij de natuurstenen muren van de bovenstad** houdt hij de lucht langs het oppervlak in beweging, zodat kalkpleister gelijkmatig droogt." },
      { key: "ttk170", waarom: "Voor één kamer in een oud huis in de bovenstad: **compact genoeg voor een smalle trap** en aan te sluiten op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Limbourg: de bovenstad of de vallei",
      alinea:
        "We rijden **via de E40** tot bij Verviers en dan de vallei van de Vesdre in, samen ruim anderhalf uur. U kiest een leverdatum bij de reservatie, en we leveren op afspraak. In de bovenstad zijn de straten smal en geplaveid. Laat vooraf weten waar de technieker kan staan, dan neemt hij een steekwagen mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim drie uur heen en terug",
      alinea:
        "Ons afhaalpunt ligt ruim anderhalf uur van Limbourg, wat neerkomt op **ruim drie uur heen en terug**. Voor één compact toestel kan dat, als u toch in de buurt van Antwerpen moet zijn. In de meeste gevallen spaart levering u een halve dag.",
    },
    buren: ["verviers", "dison", "baelen", "thimister-clermont"],
    faq: [
      {
        q: "Is dit de pagina voor de provincie Limburg?",
        a: "Nee. Deze pagina gaat over Limbourg, het stadje aan de Vesdre in de provincie Luik, met Dolhain, Goé en Bilstain. Voor Hasselt, Genk of een andere gemeente in de provincie Limburg vindt u een eigen pagina via de lijst van provincies.",
      },
      {
        q: "Hoe droogt u een huis met kalkpleister in de oude bovenstad?",
        a: "Rustig en gelijkmatig. Kalkpleister heeft tijd nodig om uit te harden en mag niet te snel uitdrogen. We zetten de droger niet te dicht bij de muur en de ventilator op afstand. De technieker meet tussendoor, zodat er niet te vroeg geschilderd wordt.",
      },
      {
        q: "Onze kelder in Dolhain blijft vochtig. Wat doet een droger daar?",
        a: "Hij haalt het vocht uit de lucht en uit de wanden, zodat de kelder bruikbaar blijft en schimmel minder kans krijgt. Dringt er water van buiten door de muur, dan lost een droger dat niet op. De technieker gaat dat na bij de plaatsing.",
      },
      {
        q: "Leveren jullie in Goé en Bilstain?",
        a: "Ja, we leveren in de hele gemeente Limbourg, ook in Goé en Bilstain buiten de vallei. Vermeld het volledige adres en of de woning aan een smalle of steile weg ligt, zodat de technieker zijn rit daarop kan voorbereiden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "baelen",
    title: "Bouwdroger huren Baelen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Baelen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Baelen",
    kicker: "Luik · aan de rand van het Hertogenwald",
    rit: { afstand: "circa 155 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Baelen ligt in het oosten van de provincie Luik, met **Eupen** als buurgemeente. Een groot deel van het grondgebied is bos: **het Hertogenwald**, dat doorloopt tot aan de stuwmeren. Vanuit Aartselaar rijden we ruim anderhalf uur naar Baelen.",
      "Ook **Membach**, in de vallei van de Vesdre, hoort bij de gemeente. In het dorp staan oude woningen en hoeves, langs de wegen nieuwere huizen, en daartussen gehuchten tussen weiden en bos.",
    ],
    bouw: {
      kop: "Een vochtig klimaat aan de rand van het bos",
      alineas: [
        "**Aan de rand van het Hertogenwald** is het klimaat vochtiger dan in het westen van het land. Een woning die in de herfst of winter gerenoveerd wordt, droogt hier niet met een open raam, want de buitenlucht is vaak even vochtig als de lucht binnen. Een bouwdroger haalt het vocht dan wel uit de ruimte.",
        "**In Membach** staan de woningen lager en dichter bij de Vesdre, met kelders en benedenverdiepingen die gevoeliger zijn voor vocht. In het hoger gelegen Baelen gaat het vaker om de renovatie van oude hoeves en dorpshuizen, met dikke muren die hun vocht traag afgeven.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een renovatie in het vochtige klimaat aan de bosrand**, waar verluchten weinig oplevert: 70 liter per dag." },
      { key: "revolution", waarom: "**Voor een kelder in Membach dicht bij de Vesdre**: deze adsorptiedroger werkt ook in een koude, vochtige ruimte." },
      { key: "teddh30", waarom: "**Voor een winterwerf in een oude hoeve**: 30 kW om de ruimte op temperatuur te brengen, zodat de droger niet op halve kracht draait. Vraagt krachtstroom (400 V)." },
      { key: "ttv4500", waarom: "Bij de dikke muren van een hoeve in Baelen **houdt hij de lucht in beweging**, zodat het vocht uit de muur kan blijven komen." },
    ],
    levering: {
      kop: "Leveren in Baelen: tot bij de grens met Eupen",
      alinea:
        "We rijden ruim anderhalf uur, **via de E313 en de E40**, en het laatste stuk langs de Vesdre of over het plateau. U kiest een leverdatum bij de reservatie, en het uur van levering spreken we samen af. Ligt de woning aan een bosweg of heeft ze een smalle toegang, zeg dan waar een bestelwagen kan staan.",
    },
    afhalen: {
      kop: "Afhalen: ruim drie uur heen en terug",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ruim anderhalf uur van Baelen. Heen en terug bent u dus **ruim drie uur onderweg**, en dat loont zelden. Bij levering haalt de technieker de toestellen ook weer op en meet hij op het einde hoeveel vocht er nog in zit.",
    },
    buren: ["limbourg", "welkenraedt", "eupen", "jalhay"],
    faq: [
      {
        q: "Waarom droogt mijn verbouwing niet met de ramen open?",
        a: "Omdat de buitenlucht in Baelen vaak even vochtig is als de lucht binnen, zeker in de herfst en de winter. Verluchten verplaatst dan alleen vocht. Een droger onttrekt het water aan de lucht en voert het af, ongeacht het weer buiten.",
      },
      {
        q: "Hoe bedien ik de toestellen als de technieker weg is?",
        a: "Dat is eenvoudig. De technieker stelt alles in bij de plaatsing en legt uit waar u op moet letten, zoals de afvoerslang of de opvangbak. Vragen in het Frans? Mail of bel ons gerust.",
      },
      {
        q: "Leveren jullie ook in Membach?",
        a: "Ja, Membach hoort bij Baelen en valt binnen onze levering. Staat de woning dicht bij de Vesdre en is er een kelder, vermeld dat dan bij de reservatie. De technieker neemt dan een toestel mee dat ook in een koude kelder werkt.",
      },
      {
        q: "Hoe lang moet een droger staan in een oude hoeve?",
        a: "Dat hangt af van de dikte van de muren en van hoeveel water er bij de renovatie in kwam. Bij dikke muren in natuursteen of baksteen rekent u eerder op enkele weken. De technieker meet bij de plaatsing en bij het ophalen, zodat u weet waar u staat.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "welkenraedt",
    title: "Bouwdroger huren Welkenraedt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Welkenraedt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Welkenraedt",
    kicker: "Luik · aan de taalgrens en de spoorlijn naar Aken",
    rit: { afstand: "circa 155 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Welkenraedt groeide **rond het station** aan de spoorlijn van Luik naar Aken, op een paar kilometer van de landsgrens. Lontzen en Eupen zijn de buurgemeenten. Van ons magazijn in Aartselaar rijden we ruim anderhalf uur naar Welkenraedt.",
      "Ook **Henri-Chapelle** hoort bij de gemeente. Het ligt hoger, met weiden en verspreide hoeves in de uitlopers van het Land van Herve. Rond het centrum van Welkenraedt staan oudere rijwoningen en nieuwere verkavelingen.",
    ],
    bouw: {
      kop: "Rijwoningen bij het station en hoeves op het plateau",
      alineas: [
        "**Rond het station** staan rijwoningen uit het einde van de negentiende en het begin van de twintigste eeuw. Ze zijn in baksteen gebouwd, met volle muren zonder spouw en een kelder onder het gelijkvloers. Wie zo'n woning aan de binnenkant isoleert, moet de muur eerst droog genoeg krijgen, anders sluit de isolatie het vocht op.",
        "**In Henri-Chapelle** gaat het eerder om hoeves en grotere woningen op het plateau, waar de winter koud en vochtig is. Een grote, onverwarmde ruimte, zoals een schuur die woning wordt, droogt pas in een redelijke tijd met een droger en een kachel samen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning bij het station**, per verdieping: 70 liter per dag, zodat de muur droog genoeg is voor binnenisolatie." },
      { key: "ttk650", waarom: "**Voor een schuur in Henri-Chapelle** die woning wordt: 110 liter per dag en een bereik tot ongeveer 600 m³, voor een groot, open volume." },
      { key: "teddh30", waarom: "**Voor een onverwarmde ruimte op het plateau** in de winter: deze kachel van 30 kW brengt de temperatuur op peil, zodat de droger rendement haalt." },
      { key: "radiaal2250", waarom: "Laag over een nieuwe chape gericht **droogt hij de vloer gelijkmatig**, ook in de hoeken van een oude schuur." },
    ],
    levering: {
      kop: "Leveren in Welkenraedt: via de E40 richting Aken",
      alinea:
        "We rijden **via de E313 en de E40** richting Aken tot bij Welkenraedt, ruim anderhalf uur. Na uw keuze van een leverdatum bevestigen we het precieze levermoment. De technieker plaatst de toestellen per ruimte, legt de afvoerslang en noteert de vochtwaarden van muur en vloer.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: aan de andere kant van het land",
      alinea:
        "Ons afhaalpunt ligt aan de andere kant van het land, ruim anderhalf uur rijden van Welkenraedt. Dat maakt **ruim drie uur heen en terug**. Voor meerdere toestellen of een kachel is dat geen optie, dus laat ze leveren en weer ophalen.",
    },
    buren: ["baelen", "lontzen", "plombieres"],
    faq: [
      {
        q: "Moet de muur droog zijn voor ik aan de binnenkant isoleer?",
        a: "Ja. Een volle bakstenen muur die nog vocht bevat en dan aan de binnenkant wordt afgedekt, kan dat vocht niet meer naar binnen afgeven. Dan ontstaat er schimmel of schade achter de isolatie. Droog daarom vooraf en laat de technieker meten.",
      },
      {
        q: "Kunnen jullie een schuur in Henri-Chapelle drogen?",
        a: "Ja, met een zware droger, een kachel en vaak een ventilator erbij. Geef bij de reservatie het volume en de staat van de ruimte door: is het dak dicht, zitten de ramen erin, is er stroom? Op basis daarvan stellen we de combinatie samen.",
      },
      {
        q: "Is een gewone stroomaansluiting genoeg voor de toestellen?",
        a: "Voor de drogers en ventilatoren wel, die werken op een standaard stopcontact. De elektrische bouwkachels vragen krachtstroom van 400 V. De technieker bekijkt bij de plaatsing wat er beschikbaar is en past de opstelling daarop aan.",
      },
      {
        q: "Leveren jullie ook vlak bij de grens met Lontzen en Eupen?",
        a: "Ja, in heel Welkenraedt, ook in de straten tegen de gemeentegrens. Lontzen en Eupen hebben een eigen pagina. Geef bij de reservatie het juiste adres door, dan klopt de planning van de rit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "eupen",
    title: "Bouwdroger huren Eupen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Eupen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Eupen",
    kicker: "Luik · hoofdstad van de Duitstalige Gemeenschap",
    rit: { afstand: "circa 155 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Eupen is **de hoofdstad van de Duitstalige Gemeenschap**. Het parlement en de regering van de Gemeenschap zetelen hier. Vanuit ons magazijn in Aartselaar rijden we er in **ongeveer anderhalf uur** naartoe.",
      "De stad heeft twee delen. In **de bovenstad** op de helling staan de barokke Sint-Niklaaskerk en de statige huizen van de vroegere lakenhandelaars. **De benedenstad** ligt in het dal, waar de Weser (Vesdre) en de Hill samenvloeien. Ten zuiden beginnen het Hertogenwald en de Hoge Venen.",
    ],
    bouw: {
      kop: "Herenhuizen boven, woningen aan de rivier beneden",
      alineas: [
        "In de bovenstad gaat het vaak om **de renovatie van een oud herenhuis**, met dikke muren, hoge plafonds en veel volume. Nieuw pleisterwerk op een oude, koude muur droogt trager dan in nieuwbouw. Bij de plaatsing doet de technieker **een vochtmeting**, zodat u weet waar u begint.",
        "In de benedenstad staan de woningen **dicht bij de Weser en de Hill**. Stond een kelder of gelijkvloers onder water, dan ruimt u eerst het water en het slib op en begint daarna het drogen. Door de ligging aan de rand van de Hoge Venen is het hier vaak koel en nat. **Onder ongeveer 15 °C verliest een condensdroger rendement**, dus in een onverwarmde ruimte hoort er een kachel bij.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een herenhuis in de bovenstad**: 70 liter per dag in ruimtes tot ongeveer 400 m³, genoeg voor een verdieping in renovatie." },
      { key: "ttk650", waarom: "**Na wateroverlast in de benedenstad**: 110 liter per dag, voor een kelder of gelijkvloers met veel vocht in vloer en muren." },
      { key: "teddh30", waarom: "Deze elektrische kachel van 30 kW werkt op krachtstroom (400 V). Ze brengt een koude kelder op temperatuur, zodat de droger zijn werk kan doen." },
      { key: "radiaal2250", waarom: "De radiaalventilator blaast vlak over een natte keldervloer en tot in de hoeken, waar het vocht na wateroverlast het langst blijft zitten." },
    ],
    levering: {
      kop: "Leveren in Eupen: via Luik en de E40",
      alinea:
        "We rijden **over de E313 naar Luik en dan de E40 richting Aken** tot de afrit Eupen. Reken op ongeveer anderhalf uur. U kiest bij de reservatie **een leverdatum** en we spreken het juiste moment met u af. Woont u in een steile straat in de bovenstad, laat dan weten of de bestelwagen tot aan de deur kan. De technieker plaatst de toestellen per ruimte en noteert de beginwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Eupen een lange rit",
      alinea:
        "Ons afhaalpunt ligt ongeveer anderhalf uur rijden van Eupen. Voor het ophalen en later het terugbrengen bent u dus **twee keer ruim drie uur** onderweg. Een droger moet bovendien rechtop vervoerd worden. Voor de meeste klanten in Eupen is levering de betere keuze.",
    },
    buren: ["raeren", "lontzen", "baelen", "jalhay"],
    faq: [
      {
        q: "Werkt een bouwdroger in een koude kelder in de benedenstad?",
        a: "Een condensdroger verliest rendement onder ongeveer 15 °C, en een onverwarmde kelder in Eupen haalt dat in het najaar en de winter zelden. Daarom zetten we er een elektrische kachel bij, of kiezen we een adsorptiedroger die ook in de koude vocht blijft opnemen.",
      },
      {
        q: "Hoe droog ik een oud herenhuis in de bovenstad na een renovatie?",
        a: "Zet per verdieping een droger, houd ramen en deuren dicht en reken op meer tijd dan in nieuwbouw. Oude muren houden veel water vast en geven het traag af. De technieker meet bij de plaatsing en bij het ophalen, zodat u weet wanneer de schilder of de vloerder kan beginnen.",
      },
      {
        q: "Leveren jullie ook in Kettenis?",
        a: "Ja. Kettenis hoort bij de stad Eupen en valt binnen ons leveringsgebied. Geef bij de reservatie het volledige adres door en vermeld of er een oprit is, dan weet de technieker waar hij kan uitladen.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "De site en de reservatie zijn in het Nederlands. Vragen in het Frans? Mail of bel ons gerust, dan bekijken we samen welke toestellen bij uw woning en uw planning passen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kelmis",
    title: "Bouwdroger huren Kelmis, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kelmis? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kelmis",
    kicker: "Luik · het zinkdorp van Neutraal Moresnet",
    rit: { afstand: "circa 150 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Kelmis, in het Frans **La Calamine**, dankt zijn naam aan kalamijn, het zinkerts dat hier lang ontgonnen werd. Van 1816 tot 1920 lag de mijn in **Neutraal Moresnet**, een klein gebied dat door zijn buren samen bestuurd werd. Bij de gemeente horen ook Hergenrath en Neu-Moresnet.",
      "Kelmis ligt in de Duitstalige Gemeenschap, tegen de grens met Duitsland. Vanuit Aartselaar zijn we er in **ongeveer anderhalf uur**. We brengen de toestellen tot in uw woning en meten bij de start hoe nat muren en vloer zijn.",
    ],
    bouw: {
      kop: "Arbeiderswoningen en de vallei van de Geul",
      alineas: [
        "Rond de vroegere mijn bouwde men **rijen arbeiderswoningen** in baksteen. Die huizen hebben vaak **geen vochtkering** en een kleine kelder. Vernieuwt u er een badkamer of het gelijkvloers, dan droogt nieuwe chape en nieuw pleisterwerk tegen een oude, koude muur. Dat vraagt meer tijd dan in nieuwbouw.",
        "De **Geul** stroomt door de gemeente, en in de lage delen langs de rivier is de grond vochtig. Daar wordt een kelder soms nat na veel regen, los van eventuele werken. **De technieker meet bij de plaatsing** of het vocht uit de werken komt of van buitenaf. Dat bepaalt of drogen blijvend helpt.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smalle rijwoning**: de compacte droger haalt 50 liter per dag uit ruimtes tot 250 m³ en gaat makkelijk een steile trap op." },
      { key: "ttk350", waarom: "Voor een gelijkvloers met verse chape: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "De ventilator verplaatst 4 500 m³ lucht per uur langs een natte gevelmuur, zodat de vochtige luchtlaag niet tegen de wand blijft hangen." },
      { key: "revolution", waarom: "**Voor een koude kelder in de Geulvallei**: deze adsorptiedroger werkt ook bij lage temperatuur en droogt via slangen." },
    ],
    levering: {
      kop: "Leveren in Kelmis: via Luik en de E40",
      alinea:
        "We rijden **over Luik en de E40 richting Aken** en nemen dan de afrit naar Kelmis. Buiten de spits duurt dat ongeveer anderhalf uur. Bij de reservatie kiest u **een leverdatum**, en de levering zelf gebeurt op afspraak. De technieker zet de toestellen per ruimte op en noteert de vochtwaarden bij de start.",
    },
    afhalen: {
      kop: "Zelf afhalen? Vanuit Kelmis een lange rit",
      alinea:
        "Ons magazijn in Aartselaar ligt op ongeveer anderhalf uur rijden. Afhalen en terugbrengen kost u dus samen **zo'n zes uur** op de baan. Een droger moet ook rechtop in de wagen staan. Daarom kiezen klanten uit Kelmis bijna altijd voor levering.",
    },
    buren: ["plombieres", "lontzen", "raeren"],
    faq: [
      {
        q: "Mijn huis in Kelmis is een oude arbeiderswoning. Waar moet ik op letten?",
        a: "Vooral op muren zonder vochtkering. Na een renovatie droogt het nieuwe werk, maar een oude bakstenen muur kan vocht uit de grond blijven aanvoeren. De technieker meet bij de start en bij het ophalen, zodat u bouwvocht en optrekkend vocht uit elkaar kunt houden.",
      },
      {
        q: "Leveren jullie ook in Hergenrath en Neu-Moresnet?",
        a: "Ja, beide dorpen horen bij de gemeente Kelmis en vallen binnen ons leveringsgebied. Geef bij de reservatie het volledige adres door, dan spreken we het levermoment met u af.",
      },
      {
        q: "Hoe lang staat een droger in een kelder bij de Geul?",
        a: "Dat hangt af van hoe nat de muren zijn en of er nog water van buitenaf binnenkomt. Komt het vocht na elke regenbui terug, dan moet u eerst de oorzaak laten aanpakken. De meting bij de plaatsing toont welk van de twee het is.",
      },
      {
        q: "Wat kost een bouwdroger in Kelmis?",
        a: "Dat hangt af van het aantal toestellen en de huurduur. Met de calculator op onze site stelt u een droogpakket samen en ziet u meteen de prijs. Twijfelt u welke toestellen u nodig hebt, bel of mail ons dan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lontzen",
    title: "Bouwdroger huren Lontzen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lontzen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lontzen",
    kicker: "Luik · dorpen tussen Eupen en de grens",
    rit: { afstand: "circa 150 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Lontzen is een landelijke gemeente in het noorden van de Duitstalige Gemeenschap, met de dorpen **Lontzen, Herbesthal en Walhorn**. Herbesthal was lang een bekend **grensstation** op de spoorlijn van Luik naar Aken.",
      "Tussen de dorpen liggen weiden met hagen en verspreide **hoeves**. Veel woningen staan vrij, en meer dan één ervan was vroeger een stal. Vanuit Aartselaar zijn we in **ongeveer anderhalf uur** bij u.",
    ],
    bouw: {
      kop: "Hoeves, verbouwde stallen en nieuwbouw op het platteland",
      alineas: [
        "Veel werk in Lontzen draait om **een oude hoeve of stal die een woning wordt**. De muren zijn dik en hebben geen spouw, en er komen isolatie en een nieuwe vloer bij. Zo brengt u veel water in een gebouw dat van zichzelf al koud is. Bij een groot volume werkt u best met een zwaardere droger en een ventilator.",
        "Aan de rand van de dorpen verschijnen ook **nieuwe woningen**. Daar wilt u vooral dat **chape en pleisterwerk op tijd droog** zijn voor de vloerder of de schilder. In het najaar is het hier koud en nat, en dan droogt een werf zonder hulp traag.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een grote verbouwde stal of schuur**: 110 liter per dag in ruimtes tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning aan de dorpsrand: 70 liter per dag, ruim genoeg voor een gelijkvloers met verse chape." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator strijkt vlak over een nieuwe vloer, zodat de lucht boven de chape in beweging blijft." },
      { key: "teddh20", waarom: "Elektrische kachel van 20 kW op krachtstroom (400 V). Ze brengt een onverwarmde hoeve boven 15 °C, waar een condensdroger goed werkt." },
    ],
    levering: {
      kop: "Leveren in Lontzen: via de E40",
      alinea:
        "Lontzen ligt vlak bij de E40. We rijden over Luik richting Aken, wat ongeveer anderhalf uur duurt. U kiest bij de reservatie **een leverdatum**; het precieze tijdstip spreken we met u af. Heeft uw hoeve een lange oprit of een erf, zeg dan vooraf **waar de bestelwagen kan staan**. De technieker plaatst de toestellen per ruimte.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het kost u een halve dag",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ongeveer anderhalf uur rijden van Lontzen, dus heen en terug bent u **ruim drie uur** onderweg. Voor een verbouwing met meerdere toestellen volstaat een gewone wagen bovendien zelden. Levering is hier de eenvoudigste weg.",
    },
    buren: ["kelmis", "raeren", "eupen", "welkenraedt"],
    faq: [
      {
        q: "Ik verbouw een oude hoeve in Lontzen. Hoeveel toestellen heb ik nodig?",
        a: "Dat hangt af van het volume, de hoeveelheid chape en pleisterwerk en de temperatuur binnen. Een grote, hoge ruimte vraagt meestal een zware droger met een ventilator ernaast. Geef bij de reservatie de oppervlakte en de hoogte door, dan stellen we een pakket samen.",
      },
      {
        q: "Leveren jullie ook in Walhorn en Herbesthal?",
        a: "Ja, alle dorpen van de gemeente Lontzen vallen binnen ons leveringsgebied. Vermeld het volledige adres en of er een erf of oprit is, zodat de technieker weet waar hij kan uitladen.",
      },
      {
        q: "Waarom droogt een verbouwde stal zo traag?",
        a: "De muren zijn dik, hebben vaak geen spouw en houden veel water vast. Bovendien is een stal of schuur zelden verwarmd. Koude lucht neemt weinig vocht op, dus zonder droger en verwarming blijft het werk weken langer nat dan nodig.",
      },
      {
        q: "Moet de chape volledig droog zijn voor de vloerder begint?",
        a: "De vloerder bepaalt welke restvochtigheid zijn vloerbekleding verdraagt. Een droge bovenlaag zegt weinig over de kern van de chape. Laat daarom meten voor u de vloer laat leggen, en houd de droger tot dan aan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "raeren",
    title: "Bouwdroger huren Raeren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Raeren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Raeren",
    kicker: "Luik · het pottenbakkersdorp aan de grens",
    rit: { afstand: "circa 160 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Raeren is bekend om zijn **steengoed**. Eeuwenlang bakten pottenbakkers hier kruiken en kannen die ver buiten de streek verhandeld werden. In de burcht van Raeren is daar een museum aan gewijd. Bij de gemeente horen ook **Eynatten en Hauset**, langs de grens met Duitsland.",
      "Ten zuiden van het dorp begint het bos richting de Hoge Venen. Dat merkt u aan het weer: er valt meer regen en de winters zijn kouder dan in Vlaanderen. Vanuit Aartselaar rijden we er in **ruim anderhalf uur** naartoe.",
    ],
    bouw: {
      kop: "Oude stenen dorpshuizen en nieuwbouw aan de grens",
      alineas: [
        "In de dorpskern staan **oude huizen in natuursteen**. Hun muren zijn dik en houden water lang vast. Isoleert en pleistert u zo'n huis opnieuw, dan **sluit u vocht op in een koude muur**. Een droger met een ventilator ernaast haalt het er gelijkmatiger uit.",
        "In Eynatten en Hauset, dicht bij Aken, gaat het vaker om **nieuwbouw en grondige renovaties**. Daar moeten **chape en pleisterwerk op tijd droog** zijn voor de afwerking. De lucht is hier vaak koud en vochtig, en dan droogt een werf zonder hulp merkbaar trager.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Eynatten of Hauset**: 70 liter per dag om chape en pleisterwerk op schema te krijgen." },
      { key: "ttv4500", waarom: "Bij een oude stenen muur blaast de ventilator de verzadigde lucht weg, zodat de droger vocht blijft opnemen." },
      { key: "teddh30", waarom: "In een koud dorpshuis brengt deze kachel van 30 kW de ruimte op temperatuur. Ze vraagt een aansluiting op krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor één kamer of een badkamer in een oud huis met een smalle trap: compact, 50 liter per dag en geschikt tot 250 m³." },
    ],
    levering: {
      kop: "Leveren in Raeren: achter Eupen, tegen de grens",
      alinea:
        "Raeren ligt **achter Eupen, tegen de Duitse grens**. Vanuit Aartselaar duurt de rit ruim anderhalf uur. U kiest bij de reservatie **een leverdatum**, en we spreken het tijdstip met u af. De technieker plaatst de toestellen, legt uit hoe ze werken en meet de muren bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: voor Raeren ver weg",
      alinea:
        "Met ruim anderhalf uur rijden per richting bent u voor afhalen **meer dan drie uur** onderweg, en voor het terugbrengen nog eens zoveel. Een droger moet ook **rechtop** vervoerd worden. Levering bespaart u die ritten.",
    },
    buren: ["eupen", "lontzen", "kelmis"],
    faq: [
      {
        q: "Hoe droog ik een oud stenen huis in Raeren?",
        a: "Gebruik een droger en een ventilator die de lucht langs de muur in beweging houdt, en houd de ramen dicht. Natuursteen houdt veel water vast en geeft het traag af. Reken dus eerder op weken dan op dagen, en laat bij het ophalen meten hoe droog de muur is.",
      },
      {
        q: "Rijden jullie ook naar Eynatten en Hauset?",
        a: "Ja, beide dorpen horen bij de gemeente Raeren en vallen binnen ons leveringsgebied. Geef het volledige adres door bij de reservatie, dan spreken we het levermoment met u af.",
      },
      {
        q: "Waarom staat er een kachel in het pakket voor een woning in Raeren?",
        a: "Een onverwarmde werf blijft hier in het najaar en de winter vaak koud. Onder ongeveer 15 °C verliest een condensdroger rendement. Met een kachel erbij droogt dezelfde ruimte sneller, op voorwaarde dat u krachtstroom ter beschikking hebt.",
      },
      {
        q: "Wie kan ik bellen met vragen over mijn pakket?",
        a: "U kunt ons bellen of mailen met de afmetingen van de ruimte, het soort werk en de gewenste startdatum. Hebt u vragen in het Frans, dan kan dat ook per mail of telefoon.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "plombieres",
    title: "Bouwdroger huren Plombières, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Plombières? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Plombières",
    kicker: "Luik · bij het drielandenpunt van Vaals",
    rit: { afstand: "circa 145 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Plombières, ook Blieberg genoemd, ligt in de noordoosthoek van de provincie Luik. De naam verwijst naar **het lood** dat hier vroeger ontgonnen werd. Bij Gemmenich ligt het **drielandenpunt** met Nederland en Duitsland.",
      "Tot de gemeente horen **Gemmenich, Moresnet, Montzen, Hombourg, Sippenaeken en Plombières** zelf. In Moresnet overspant een groot spoorviaduct de vallei van de Geul. Vanuit Aartselaar zijn we hier in **ongeveer anderhalf uur**.",
    ],
    bouw: {
      kop: "Dorpswoningen in de Geulvallei en hoeves op de hoogte",
      alineas: [
        "**In de vallei van de Geul** staan de huizen laag en dicht bij het water. Na een natte periode trekt er vocht in kelders en gelijkvloersen. Wordt zo'n woning gerenoveerd, dan zit er **bouwvocht in het nieuwe werk en soms grondvocht in de muren**. De technieker meet bij de plaatsing welk deel de droger kan wegwerken.",
        "Op de hoogten rond Gemmenich, Montzen en Hombourg staan **hoeves en vrijstaande woningen**. Daar gaat het vaak om een renovatie of **een schuur die een woning wordt**, met veel volume, dikke muren en een nieuwe vloer. Een zware droger met een ventilator erbij houdt de droogtijd dan beperkt.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een vochtige kelder in de Geulvallei**: deze adsorptiedroger blijft werken in de koude en droogt via slangen." },
      { key: "ttk650", waarom: "Voor een verbouwde schuur bij Montzen of Hombourg: 110 liter per dag, voor een hoog volume tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Over de verse chape van een gerenoveerde hoeve: de radiaalventilator (2 250 m³/u) houdt de lucht langs vloer en hoeken in beweging." },
      { key: "ttk350", waarom: "Voor een dorpswoning in Gemmenich die per verdieping gerenoveerd wordt: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Plombières: via de E313 en Luik",
      alinea:
        "We rijden **over de E313 en Luik** naar Plombières, ongeveer anderhalf uur. De leverdatum kiest u bij de reservatie; het precieze uur spreken we samen af. Sommige wegen in de vallei zijn smal en steil. Laat vooraf weten of de bestelwagen tot bij de deur kan, dan neemt de technieker een steekkar mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een halve dag rijden",
      alinea:
        "Vanuit Plombières rijdt u ongeveer anderhalf uur naar ons afhaalpunt, dus **zo'n drie uur** heen en terug. Bij een verbouwing met meerdere toestellen past alles bovendien zelden in één wagen. Met levering meet de technieker ook meteen het vocht.",
    },
    buren: ["kelmis", "welkenraedt", "aubel", "voeren"],
    faq: [
      {
        q: "Leveren jullie in alle dorpen van Plombières, ook in Sippenaeken?",
        a: "Ja. Gemmenich, Moresnet, Montzen, Hombourg, Sippenaeken en Plombières zelf vallen allemaal binnen ons leveringsgebied. Geef het volledige adres en de toegang door, want enkele wegen in de vallei zijn smal en steil.",
      },
      {
        q: "Mijn kelder in Moresnet wordt nat na veel regen. Helpt een droger?",
        a: "Voor het vocht dat na een natte periode in muren en vloer zit, wel. Komt het water telkens opnieuw binnen, dan moet u eerst die oorzaak laten oplossen. De technieker meet bij de start, zodat u weet of drogen blijvend helpt.",
      },
      {
        q: "Kan ik in het Frans met jullie communiceren?",
        a: "Onze site en de reservatie zijn in het Nederlands. Hebt u liever contact in het Frans? Mail of bel ons gerust, dan zoeken we samen het pakket dat bij uw werk past.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een verbouwde schuur?",
        a: "Dat hangt af van het volume, de dikte van de chape en de temperatuur binnen. Een hoge, open schuur vraagt meestal een zware droger en een ventilator, in de koude maanden aangevuld met een kachel. Geef de oppervlakte en de hoogte door, dan stellen we een pakket samen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jalhay",
    title: "Bouwdroger huren Jalhay, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Jalhay? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Jalhay",
    kicker: "Luik · aan de Gileppe en de Hoge Venen",
    rit: { afstand: "circa 155 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Jalhay ligt tussen Spa en Eupen, aan de noordrand van **de Hoge Venen**. Op het grondgebied ligt **het stuwmeer van de Gileppe**, met de bekende stenen leeuw op de dam. De gemeente bestaat uit Jalhay en Sart met hun gehuchten tussen bos en veen.",
      "Het klimaat is hier ruwer dan in Vlaanderen: er valt meer neerslag, het vriest vaker en de winter duurt langer. Wat binnen nat is, droogt daardoor niet vanzelf. Vanuit Aartselaar zijn we in **ongeveer anderhalf uur** ter plaatse.",
    ],
    bouw: {
      kop: "Stenen huizen en tweede verblijven op de hoogte",
      alineas: [
        "De oudere huizen in Jalhay en Sart zijn gebouwd in natuursteen, met dikke muren en kleine ramen. Renoveert en isoleert u zo'n huis, dan komt **nieuwe chape en pleisterwerk op een koude ondergrond**. Zonder verwarming haalt de binnenlucht in het najaar zelden 15 °C, en dan **verliest een condensdroger rendement**.",
        "Er staan ook veel **vakantiewoningen en tweede verblijven** die een deel van het jaar leeg en onverwarmd blijven. Op de koude muren slaat dan condens neer, zodat een renovatie vaak begint in een huis dat al vochtig is. De technieker meet bij de plaatsing waar het vocht zit.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koud huis op de hoogte**: de adsorptiedroger blijft vocht opnemen bij temperaturen waar een condensdroger weinig meer doet." },
      { key: "teddh30", waarom: "Deze kachel van 30 kW op krachtstroom (400 V) warmt een onverwarmd tweede verblijf op, zodat de droger vat krijgt op het bouwvocht." },
      { key: "ttk350", waarom: "Voor een gerenoveerde stenen woning in Sart: 70 liter per dag voor een verdieping met nieuwe chape." },
      { key: "ttv4500", waarom: "Bij een dikke muur met condens houdt de ventilator de lucht in beweging, zodat het vocht niet tegen de wand blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Jalhay: via Verviers het plateau op",
      alinea:
        "We rijden over Luik en de E42 naar Verviers en dan naar Jalhay of Sart, samen ongeveer anderhalf uur. U kiest bij de reservatie **een leverdatum**; het uur spreken we met u af. In de winter kan het hier besneeuwd of glad zijn. Laat daarom weten **of uw oprit vlot bereikbaar is**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Jalhay ruim drie uur",
      alinea:
        "Met ongeveer anderhalf uur per richting bent u voor afhalen **ruim drie uur** onderweg. In de koude maanden hebt u hier meestal ook een kachel nodig, en twee of drie toestellen passen zelden in een gewone wagen. Leveren is hier de logische keuze.",
    },
    buren: ["eupen", "baelen", "spa", "theux", "limbourg"],
    faq: [
      {
        q: "Werkt een bouwdroger in een koud huis aan de Hoge Venen?",
        a: "Een condensdroger heeft warmte nodig: onder ongeveer 15 °C daalt zijn rendement sterk. Daarom combineren we in Jalhay vaak een droger met een kachel, of kiezen we een adsorptiedroger die ook in de koude blijft werken.",
      },
      {
        q: "Mijn vakantiewoning in Sart is vochtig na de winter. Wat doe ik eerst?",
        a: "Eerst verwarmen en meten. Een huis dat maanden leeg en onverwarmd stond, heeft vaak condens op de koude muren. Met een kachel en een droger samen haalt u dat vocht eruit. De meting toont daarna of er nog vocht van buitenaf binnenkomt.",
      },
      {
        q: "Leveren jullie ook in de winter in Jalhay?",
        a: "Ja. Omdat het plateau besneeuwd of glad kan zijn, spreken we het levermoment in de winter met wat meer marge af. Meld bij de reservatie of uw oprit steil of moeilijk bereikbaar is, dan weet de technieker vooraf hoe hij de toestellen binnenbrengt.",
      },
      {
        q: "Hoe lang duurt drogen in een stenen woning?",
        a: "Langer dan in nieuwbouw, want natuursteen houdt veel water vast en de lucht op het plateau is koud en vochtig. De precieze duur hangt af van de werken en de temperatuur binnen. Laat bij het ophalen meten of muren en chape droog genoeg zijn voor de afwerking.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "spa",
    title: "Bouwdroger huren Spa, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Spa? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Spa",
    kicker: "Luik · de stad van het kuuroord",
    rit: { afstand: "circa 150 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Spa is **het kuuroord** waaraan elke 'spa' zijn naam ontleent. Rond de Pouhon Pierre le Grand, het casino en de oude badgebouwen groeide een stad van **villa's, hotels en herenhuizen** voor de kuurgasten. Op de heuvel boven de stad liggen de huidige thermen.",
      "De stad ligt in een dal tussen beboste hellingen, met ten oosten het **meer van Warfaaz**. Veel oude gebouwen staan in steen, met kelders en hoge verdiepingen. Vanuit Aartselaar rijden we in **ongeveer anderhalf uur** naar Spa.",
    ],
    bouw: {
      kop: "Villa's uit de kuurtijd en woningen in het dal",
      alineas: [
        "De **villa's en herenhuizen uit de belle époque** hebben hoge plafonds, grote kamers en vaak een souterrain. Renoveert u zo'n gebouw of verdeelt u het in appartementen, dan droogt u **veel volume tegelijk**. Een zware droger per verdieping en een ventilator in de grote ruimtes houden de planning haalbaar.",
        "In het centrum, **in het dal van de Wayai**, liggen woningen en handelspanden laag. Na een natte periode of **wateroverlast** krijgen kelders en gelijkvloersen het hier zwaar te verduren, en oude muren zonder vochtkering trekken vocht op. De technieker meet bij de plaatsing of het om bouwvocht gaat of om water van buitenaf.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een villa met hoge kamers**: 110 liter per dag, voor een groot volume tot ongeveer 600 m³ dat in één keer gerenoveerd wordt." },
      { key: "ttv4500", waarom: "In een salon met een hoog plafond mengt de ventilator de lucht, zodat de droge lucht ook bij de muren en in de hoeken komt." },
      { key: "ttk350", waarom: "Voor een appartement in een omgebouwde villa: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "**Na wateroverlast in een kelder in het centrum**: de radiaalventilator blaast over de vloer en langs de plinten, waar het vocht het langst blijft." },
    ],
    levering: {
      kop: "Leveren in Spa: via Luik en Verviers het dal in",
      alinea:
        "We rijden **over de E313 en de E42** en dan via Theux naar Spa. De rit duurt ongeveer anderhalf uur. Bij het boeken kiest u **een leverdatum**, en we leveren op afspraak. Heeft de villa een lange oprit of het appartementsgebouw geen lift, meld dat dan vooraf. De technieker zet elk toestel in de juiste ruimte en noteert de beginwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Spa een lange omweg",
      alinea:
        "Ons afhaalpunt ligt ongeveer anderhalf uur rijden van Spa, dus heen en terug kost u **zo'n drie uur**. Een droger moet ook rechtop vervoerd worden. Voor een villa met meerdere toestellen is levering de praktische keuze.",
    },
    buren: ["jalhay", "theux", "stoumont"],
    faq: [
      {
        q: "Ik renoveer een villa uit de kuurtijd in Spa. Hoe pak ik het drogen aan?",
        a: "Zet per verdieping een droger en in de grote kamers een ventilator om de lucht te mengen. Hoge plafonds en dikke muren betekenen veel volume en veel water. Geef bij de reservatie de oppervlakte en de hoogte door, zodat we een pakket kunnen voorstellen dat bij het gebouw past.",
      },
      {
        q: "Wat doe ik als mijn kelder in het centrum van Spa onder water stond?",
        a: "Ruim eerst het water en het slib op en droog daarna de vloer en de muren. Een droger met een radiaalventilator haalt het vocht uit de vloer en de onderkant van de muren. Vermeld bij de reservatie hoe hoog het water stond, dan brengt de technieker de juiste toestellen mee.",
      },
      {
        q: "Zijn jullie toestellen stil genoeg voor een appartementsgebouw?",
        a: "Een droger draait dag en nacht en maakt een hoorbaar, constant geluid. Meestal staat hij in een ruimte die in renovatie is. Zet hem op een harde vloer en niet tegen een gemeenschappelijke muur, dan hebben de buren er weinig last van.",
      },
      {
        q: "Hoe weet ik of het souterrain droog genoeg is om af te werken?",
        a: "Door te meten. De technieker noteert bij de plaatsing de vochtwaarden van muren en vloer en meet opnieuw bij het ophalen. Uw schilder of vloerder bepaalt welke waarde zijn afwerking verdraagt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "theux",
    title: "Bouwdroger huren Theux, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Theux? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Theux",
    kicker: "Luik · aan de Hoëgne onder Franchimont",
    rit: { afstand: "circa 145 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Theux ligt **in het dal van de Hoëgne**, tussen Spa en Pepinster. Boven het stadje staan **de ruïnes van de burcht van Franchimont**. In het oude centrum vindt u een romaanse kerk en een kern van huizen in natuursteen.",
      "Bij de gemeente horen ook **Polleur en La Reid**, landelijke dorpen op de hoogten rond het dal. De streek is heuvelachtig en bebost, en natter dan Vlaanderen. Vanuit Aartselaar rijden we er in **bijna anderhalf uur** naartoe.",
    ],
    bouw: {
      kop: "Huizen aan de Hoëgne en hoeves op de hoogte",
      alineas: [
        "Het centrum van Theux ligt **laag langs de Hoëgne**. Oude woningen in natuursteen hebben er kelders die bij hoog water nat worden, en een gelijkvloers dat moeilijk opwarmt. Na **wateroverlast** of bij een renovatie begint u daarom met een meting: zit het vocht in het nieuwe werk, of komt het van onderuit?",
        "In Polleur en La Reid staan **hoeves en vrijstaande woningen** op het plateau. Daar gaat het vaker om een verbouwing of nieuwbouw met chape en pleisterwerk. Een onverwarmde woning op de hoogte is in het najaar koud. **Een kachel naast de droger** brengt de ruimte op een temperatuur waarbij drogen vlot gaat.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na wateroverlast langs de Hoëgne**: 110 liter per dag voor een gelijkvloers of kelder vol vocht." },
      { key: "radiaal2250", waarom: "De radiaalventilator strijkt over een keldervloer en langs de onderkant van de muren, waar het water bleef staan." },
      { key: "teddh20", waarom: "Voor een verbouwde hoeve in Polleur of La Reid zonder verwarming: deze kachel van 20 kW op krachtstroom (400 V) brengt de ruimte boven 15 °C." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning op het plateau: 70 liter per dag om chape en pleisterwerk op tijd klaar te krijgen voor de afwerking." },
    ],
    levering: {
      kop: "Leveren in Theux: via Verviers het Hoëgnedal in",
      alinea:
        "Theux ligt **vlak bij de E42**, tussen Verviers en Spa. Vanuit Aartselaar duurt de rit bijna anderhalf uur. U kiest bij de reservatie **een leverdatum**, en de levering gebeurt op afspraak. Ligt uw woning op een helling in La Reid of aan een smalle straat in het centrum, meld dat dan vooraf. De technieker plaatst de toestellen en meet de muren bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna drie uur rijden",
      alinea:
        "Vanuit Theux bent u voor een rit naar ons afhaalpunt en terug **bijna drie uur** onderweg. Na wateroverlast wilt u liever niet weg van uw woning, en een pakket met droger en ventilator past zelden in één wagen. Levering is de eenvoudigste weg.",
    },
    buren: ["spa", "jalhay", "pepinster", "sprimont"],
    faq: [
      {
        q: "Mijn huis aan de Hoëgne had water in de kelder. Wanneer kan ik drogen?",
        a: "Zodra het staande water en het slib weg zijn. Een droger is bedoeld voor het vocht dat in vloer en muren achterblijft. Hoe sneller u begint, hoe kleiner de kans op schimmel. Vermeld bij de reservatie hoe hoog het water stond, dan stellen we de juiste toestellen samen.",
      },
      {
        q: "Leveren jullie ook in Polleur en La Reid?",
        a: "Ja, alle dorpen van de gemeente Theux vallen binnen ons leveringsgebied. Geef het adres en de toegang door, vooral als de woning op een helling of aan een smalle landweg ligt, zodat de technieker weet hoe hij de toestellen binnenbrengt.",
      },
      {
        q: "Waarom komt er een kachel bij mijn pakket in La Reid?",
        a: "Op het plateau is het in het najaar en de winter koud, en een onverwarmde verbouwing haalt dan geen 15 °C. Onder die temperatuur verliest een condensdroger veel rendement. Met een kachel erbij droogt dezelfde ruimte merkbaar sneller.",
      },
      {
        q: "Hoe weet ik of mijn muren in Theux droog genoeg zijn voor de schilder?",
        a: "Door te meten. De technieker noteert bij de plaatsing de vochtwaarden van muren en vloer, en meet opnieuw bij het ophalen. Zo hebt u een cijfer voor de schilder of de vloerder en hoeft u niet op het gevoel af te gaan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "malmedy",
    title: "Bouwdroger huren Malmedy, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Malmedy? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Malmedy",
    kicker: "Provincie Luik · stad aan de Warche onder de Hoge Venen",
    rit: { afstand: "circa 175 km", tijd: "bijna twee uur" },
    intro: [
      "Malmedy ligt in het dal waar **de Warchenne in de Warche** uitmondt, aan de rand van de Hoge Venen. Vanuit ons magazijn in Aartselaar rijdt u er bijna twee uur. De stad werd in 1920 Belgisch en is Franstalig, met taalfaciliteiten voor Duitstaligen. Bekend zijn de kathedraal en de **Cwarmê**, het carnaval van Malmedy.",
      "Het centrum werd in december 1944 zwaar gebombardeerd en na de oorlog grotendeels heropgebouwd. Daardoor staan er veel **naoorlogse stadswoningen** naast oudere huizen in breuksteen. Rond de stad liggen dorpen als Bévercé en Xhoffraix, hoger op de hellingen richting venen.",
    ],
    bouw: {
      kop: "Naoorlogse woningen in het dal, stenen huizen tegen de venen",
      alineas: [
        "Veel **naoorlogse woningen in het centrum** krijgen nu een grondige renovatie: een nieuwe badkamer, een chape, leidingen in de muren. Die werken brengen veel water in huis. Heeft de woning een kelder in het dal, ga dan eerst na of het vocht van de werken komt of van buiten. **Bouwvocht kunt u wegdrogen**, insijpelend grondwater niet.",
        "Hoger op de hellingen is de winter langer en natter dan in Vlaanderen. Een stenen huis dat daar in het najaar verbouwd wordt, droogt niet met open ramen, want de buitenlucht is zelf koud en vochtig. **Warm de ruimte eerst op en droog daarna.** Een condensdroger heeft boven 15 °C nodig om goed te werken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een naoorlogse woning in het centrum** die verdieping per verdieping vernieuwd wordt: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "teddh30", waarom: "Voor een verbouwing hoger op de hellingen in de winter: deze bouwkachel van 30 kW brengt een koude ruimte boven 15 °C. Hij vraagt een aansluiting op 400 V." },
      { key: "revolution", waarom: "**Voor een koele kelder in het dal**: deze adsorptiedroger blijft ook werken waar de temperatuur laag blijft." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging langs een dikke muur in breuksteen, zodat de droger het vocht sneller opneemt." },
    ],
    levering: {
      kop: "Leveren in Malmedy: een lange rit, goed gepland",
      alinea:
        "Malmedy ligt op bijna twee uur rijden van Aartselaar. Daarom combineren we de rit waar mogelijk met andere adressen in de streek. U kiest bij de reservatie een leverdatum; **in Wallonië leveren we op afspraak**. De technieker plaatst de toestellen in de juiste ruimtes en legt de afvoer. Ligt uw werf dicht bij het circuit, houd dan rekening met druk verkeer tijdens een raceweekend.",
    },
    afhalen: {
      kop: "Afhalen vanuit Malmedy: bijna vier uur heen en terug",
      alinea:
        "Een toestel afhalen in Aartselaar kost u vanuit Malmedy bijna twee uur per rit, dus **bijna vier uur heen en terug**. Bij het terugbrengen rijdt u die afstand opnieuw. Voor de meeste werven in Malmedy is levering daarom de praktischere keuze.",
    },
    buren: ["weismes", "stavelot", "jalhay"],
    faq: [
      {
        q: "Leveren jullie ook in de dorpen boven Malmedy?",
        a: "Ja, ook Bévercé, Xhoffraix en de andere dorpen van de gemeente horen bij ons leveringsgebied. Ligt er sneeuw op de weg naar boven, dan nemen we contact met u op om de levering af te stemmen.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Vermeld bij de reservatie wie de technieker ter plaatse ontvangt en hoe we die persoon kunnen bereiken.",
      },
      {
        q: "Hoe droog ik een kelder in een naoorlogse woning na een renovatie?",
        a: "Houd de kelderdeur dicht en kies een droger die ook in een koele ruimte werkt, eventueel met een ventilator tegen de natste muur. Een kelder in het dal warmt zelden op, en dan schiet een condensdroger alleen vaak tekort.",
      },
      {
        q: "Waarom duurt drogen bij de Hoge Venen langer dan in Vlaanderen?",
        a: "Het is er kouder en natter. Koude lucht neemt minder vocht op, en een stenen muur geeft zijn water traag af. Verwarm de ruimte, houd ramen en deuren dicht en laat de droger zijn werk doen, dan haalt u een groot deel van dat verschil in.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "weismes",
    title: "Bouwdroger huren Weismes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Weismes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Weismes",
    kicker: "Provincie Luik · het dak van België",
    rit: { afstand: "circa 185 km", tijd: "ongeveer twee uur" },
    intro: [
      "Weismes, in het Frans **Waimes**, ligt op het plateau van de Hoge Venen, op ongeveer twee uur rijden van Aartselaar. Op het grondgebied liggen **het Signaal van Botrange**, het hoogste punt van België, en het stuwmeer van Robertville. De gemeente werd in 1920 Belgisch en is Franstalig, met taalfaciliteiten voor Duitstaligen.",
      "De gemeente telt verschillende dorpen, zoals **Robertville, Ovifat, Sourbrodt en Faymonville**. Bij Ovifat staat de burcht van Reinhardstein. Wandelaars en langlaufers komen hier graag, en daarom staan er ook vakantiewoningen naast de gewone gezinswoningen.",
    ],
    bouw: {
      kop: "Hoog, koud en nat: bouwen op het venenplateau",
      alineas: [
        "Op het plateau valt veel neerslag, in de winter vaak als sneeuw, en de vorst houdt er langer aan dan in Vlaanderen. Een ruwbouw of renovatie in het najaar droogt niet door te verluchten, want de buitenlucht is zelf koud en vochtig. **Een bouwkachel en een droger samen** zijn hier in de winter eerder regel dan uitzondering.",
        "Een **vakantiewoning die maanden leeg staat**, koelt volledig af. Op de koude muren slaat vocht neer, en kasten en textiel beginnen muf te ruiken. Moet u zo'n huis drogen na een gesprongen leiding, dan begint u met een ijskoude constructie. **Kies dan een droger die bij lage temperaturen blijft werken**, of verwarm eerst.",
      ],
    },
    toestellen: [
      { key: "teddh30", waarom: "**Voor een werf op het plateau in de winter**: deze bouwkachel van 30 kW warmt de ruimte op tot de droger zijn werk kan doen. Voorzie wel krachtstroom (400 V)." },
      { key: "revolution", waarom: "**Voor een vakantiewoning die lang onverwarmd stond**: deze adsorptiedroger blijft vocht opnemen waar een condensdroger nog nauwelijks iets doet." },
      { key: "ttk350", waarom: "Voor een woning in Robertville of Faymonville die volledig gerenoveerd wordt: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "radiaal2250", waarom: "Na een gesprongen leiding: de radiaalventilator blaast gericht over de natte vloer en in de hoeken, waar het water het langst blijft staan." },
    ],
    levering: {
      kop: "Leveren in Weismes: ongeveer twee uur, op afspraak",
      alinea:
        "Weismes hoort bij onze verste adressen: ongeveer twee uur rijden. We combineren de rit waar mogelijk met andere leveringen in de Oostkantons. Bij de reservatie duidt u een leverdatum aan; **het uur van levering spreken we nadien met u af**. Bent u zelf niet ter plaatse, regel dan dat iemand de technieker binnenlaat.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: voor Weismes zelden handig",
      alinea:
        "Heen en terug naar ons afhaalpunt is ongeveer vier uur rijden, en met sneeuw op het plateau langer. Woont u in Vlaanderen en hebt u hier een vakantiewoning, dan kunt u een toestel meenemen op weg naar het huis. **Vervoer een droger altijd rechtop.**",
    },
    buren: ["malmedy", "buetgenbach", "amel"],
    faq: [
      {
        q: "Ik ben niet ter plaatse in mijn vakantiewoning in Weismes. Kunnen jullie toch leveren?",
        a: "Ja, als iemand de technieker binnenlaat: een buur, de beheerder of uw aannemer. Vermeld bij de reservatie de naam en het telefoonnummer van die persoon, dan kan de technieker de toestellen plaatsen en de afvoer leggen.",
      },
      {
        q: "Werkt een bouwdroger wel bij de temperaturen op de Hoge Venen?",
        a: "Een condensdroger heeft boven 15 °C nodig om goed te werken. In een onverwarmd huis op het plateau ligt de temperatuur in de winter ver daaronder. Zet er dan een bouwkachel bij, of kies een adsorptiedroger die ook in de koude werkt.",
      },
      {
        q: "Wat als er sneeuw ligt op de dag van de levering?",
        a: "Dan nemen we vooraf contact met u op. Rond Ovifat en Sourbrodt kan sneeuw de wegen moeilijk berijdbaar maken. In dat geval spreken we samen een andere leverdag af, zodat u niet tevergeefs wacht.",
      },
      {
        q: "Hoe pak ik een waterlek na vorst in een tweede verblijf aan?",
        a: "Laat eerst de leiding herstellen en verwijder het staande water. Begin daarna meteen met drogen: een radiaalventilator over de vloer en een droger die in de koude werkt. Hoe sneller u begint, hoe minder vocht in vloer en muren trekt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "stavelot",
    title: "Bouwdroger huren Stavelot, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Stavelot? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Stavelot",
    kicker: "Provincie Luik · abdijstad aan de Amblève",
    rit: { afstand: "circa 170 km", tijd: "bijna twee uur" },
    intro: [
      "Stavelot groeide rond **de abdij**, waarin vandaag een museum zit. De oude stad ligt op de helling boven de Amblève, op bijna twee uur rijden van Aartselaar. U vindt er smalle straten, huizen in natuursteen en vakwerk en daken in leien. Tijdens de Laetare trekken de **Blancs Moussis** door de straten.",
      "De gemeente is groter dan het stadje. Ook **Francorchamps**, met het bekende circuit, en **Coo**, met zijn waterval op de Amblève, horen erbij. Omdat de streek veel bezoekers trekt, staan er naast gezinswoningen ook veel gîtes en vakantiewoningen.",
    ],
    bouw: {
      kop: "Een historische stad op de helling, een vallei met toeristen",
      alineas: [
        "In de **oude kern rond de abdij** gaat het vooral om renovatie. De muren zijn dik, van breuksteen en vaak zonder vochtkering, en de kelders liggen tegen de helling. Nieuw pleisterwerk op zo'n muur droogt trager dan op een bakstenen binnenmuur, omdat de steen erachter zelf vocht vasthoudt. **Laat het restvocht meten** voor u schildert of behangt.",
        "In het Amblèvedal en rond Coo worden veel woningen aan toeristen verhuurd. Daar draait alles om de planning: de gîte moet droog zijn voor de eerste gasten. Wordt er in de winter gewerkt, dan is de vallei koud en vochtig. **Voldoende droogcapaciteit en warmte** houden die planning haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een volledige gîte die tussen twee seizoenen gerenoveerd wordt**: 110 liter per dag, voor ruimtes tot 600 m³." },
      { key: "ttv4500", waarom: "Tegen een **breukstenen muur in de oude kern**: de ventilator haalt de vochtige luchtlaag van de wand, zodat het pleisterwerk sneller droogt." },
      { key: "teddh20", waarom: "Voor een kleinere woning in het dal: deze bouwkachel van 20 kW brengt de ruimte boven 15 °C. Hij werkt op 400 V." },
      { key: "ttk170", waarom: "Voor een appartement of een kamer boven een winkel in het centrum: compact, 0,75 kW, en makkelijk een smalle trap op te dragen." },
    ],
    levering: {
      kop: "Leveren in Stavelot: bijna twee uur via Luik",
      alinea:
        "Naar Stavelot rijden we via Luik, een rit van bijna twee uur. Daarom bundelen we leveringen in de streek. U kiest een leverdatum wanneer u reserveert, en omdat Stavelot in Wallonië ligt, **leveren we op afspraak**. De straten rond de abdij zijn smal en steil. Meld vooraf of de bestelwagen tot aan de deur kan.",
    },
    afhalen: {
      kop: "Afhalen vanuit Stavelot loont zelden",
      alinea:
        "Een rit naar Aartselaar en terug kost u bijna vier uur, en bij het terugbrengen nog eens zoveel. Komt u als eigenaar van een vakantiewoning toch vanuit Vlaanderen, dan kan afhalen wel passen. **Reserveer vooraf**, zodat het toestel klaarstaat.",
    },
    buren: ["malmedy", "trois-ponts", "stoumont", "spa"],
    faq: [
      {
        q: "Mijn gîte bij Coo moet droog zijn voor het seizoen. Hoe plan ik dat?",
        a: "Begin te drogen zodra het natte werk klaar is, niet een week voor de eerste gasten. Vers pleisterwerk en een chape hebben weken nodig, en in een koude vallei nog langer. Vermeld bij de reservatie wanneer de gîte klaar moet zijn.",
      },
      {
        q: "Leveren jullie ook in Francorchamps?",
        a: "Ja, Francorchamps hoort bij de gemeente Stavelot en dus bij ons leveringsgebied. Tijdens een groot evenement op het circuit raakt het verkeer in de buurt verzadigd. Kies voor de levering liever een andere dag.",
      },
      {
        q: "Hoe lang droogt nieuw pleisterwerk op een oude stenen muur?",
        a: "Langer dan op een moderne binnenmuur, omdat de steen erachter zelf vocht vasthoudt. Reken eerder op weken dan op dagen. Een vochtmeting vertelt u wanneer u kunt schilderen, zodat u niet hoeft te gokken.",
      },
      {
        q: "Kan een bouwdroger in een huis met vakwerk?",
        a: "Ja, maar droog niet te snel. Hout dat te snel uitdroogt, kan krimpen en scheuren. Stel de droger zo in dat de ruimte geleidelijk droogt, en laat ook het vocht in het hout controleren, niet alleen in het pleisterwerk ertussen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "trois-ponts",
    title: "Bouwdroger huren Trois-Ponts, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Trois-Ponts? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Trois-Ponts",
    kicker: "Provincie Luik · waar de Salm in de Amblève stroomt",
    rit: { afstand: "circa 175 km", tijd: "bijna twee uur" },
    intro: [
      "In Trois-Ponts stroomt **de Salm in de Amblève**. Het dorp ligt diep in het dal tussen beboste hellingen, op bijna twee uur rijden van Aartselaar. De spoorlijn volgt de rivier, en iets stroomafwaarts ligt de waterval van Coo.",
      "Boven het dal liggen de deelgemeenten **Wanne, Fosse en Basse-Bodeux**, landelijke dorpen op de hoogvlakte. In het centrum staan oudere woningen in natuursteen, op het plateau vooral hoeves. Daarnaast telt de gemeente een aantal vakantiewoningen voor wandelaars.",
    ],
    bouw: {
      kop: "Een dal met twee rivieren en een plateau erboven",
      alineas: [
        "Onder in het dal, **dicht bij de rivieren**, is de lucht vaak vochtig. Woningen aan het water hebben koele kelders, en een gelijkvloers kan na een natte winter muf ruiken. Renoveert u zo'n huis, zoek dan eerst uit of het vocht van de werken komt of van buiten. Alleen bouwvocht verdwijnt blijvend met een droger.",
        "Op het plateau van Wanne en Basse-Bodeux worden hoeves in breuksteen vaak verbouwd tot woning of gîte. De winters zijn er koud en lang. Een stal die woonruimte wordt, krijgt **nieuwe vloeren en nieuw pleisterwerk** binnen dikke, koude muren. Dat droogt alleen goed met warmte en ontvochtiging samen.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kelder vlak bij de Salm of de Amblève**: deze adsorptiedroger blijft vocht opnemen in een ruimte die het hele jaar koel blijft." },
      { key: "teddh30", waarom: "Voor een hoeve in Wanne die in de winter verbouwd wordt: deze bouwkachel van 30 kW warmt de ruimte op tot drogen weer zin heeft. Hij werkt op 400 V." },
      { key: "ttk650", waarom: "Voor een verbouwde stal of schuur met veel verse chape: 110 liter per dag, voor ruimtes tot 600 m³." },
      { key: "ttv4500", waarom: "Voor een gelijkvloers aan de rivier dat muf blijft: de ventilator zet de lucht in beweging, zodat ook de hoeken drogen." },
    ],
    levering: {
      kop: "Leveren in Trois-Ponts: via Luik en dan het dal in",
      alinea:
        "Trois-Ponts ligt op bijna twee uur rijden van Aartselaar. We plannen de rit waar mogelijk samen met andere adressen in de streek. U kiest bij de reservatie een leverdatum, en **in Wallonië leveren we op afspraak**. Ligt uw werf op het plateau, vermeld dan of de oprit in de winter goed bereikbaar is.",
    },
    afhalen: {
      kop: "Afhalen: bijna vier uur onderweg",
      alinea:
        "Naar ons afhaalpunt en terug bent u bijna vier uur kwijt, en voor het terugbrengen nog eens zoveel. Voor één toestel weegt dat zelden op tegen een levering. Haalt u toch zelf af, **reserveer dan vooraf** en vervoer de droger rechtop.",
    },
    buren: ["stavelot", "stoumont", "lierneux", "vielsalm"],
    faq: [
      {
        q: "Mijn huis ligt aan de Amblève en de kelder blijft vochtig. Lost een droger dat op?",
        a: "Bouwvocht na werken droogt een droger weg. Komt het water van buitenaf of van onderuit, dan keert het terug zodra de droger weg is. Laat daarom eerst onderzoeken waar het vocht vandaan komt.",
      },
      {
        q: "Hoe droog ik een stal die tot woning wordt omgebouwd?",
        a: "Met warmte en ontvochtiging samen. Een oude stal heeft dikke muren en een koude vloer, en daar komt veel nieuw nat werk bij. Breng de ruimte eerst boven 15 °C, zet dan een droger met voldoende capaciteit, en laat meten voor de vloer wordt gelegd.",
      },
      {
        q: "Leveren jullie ook in Wanne, Fosse en Basse-Bodeux?",
        a: "Ja, de dorpen op het plateau horen bij ons leveringsgebied. Ze liggen hoger en kouder dan het dorp in het dal. Voor een werf daar raden we in de winter vaak een bouwkachel naast de droger aan.",
      },
      {
        q: "Hoe verloopt een levering in Trois-Ponts?",
        a: "U kiest bij de reservatie een leverdatum, en omdat het een rit van bijna twee uur is, spreken we het moment van levering met u af. De technieker plaatst de toestellen en legt de afvoer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "stoumont",
    title: "Bouwdroger huren Stoumont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Stoumont? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Stoumont",
    kicker: "Provincie Luik · dorpen boven de Amblève",
    rit: { afstand: "circa 160 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Stoumont is **een uitgestrekte, bosrijke gemeente** langs de Amblève, op ruim anderhalf uur rijden van Aartselaar. Een stadskern is er niet. De gemeente bestaat uit dorpen als **La Gleize, Chevron, Lorcé, Rahier** en Stoumont zelf, verspreid over dalen en hoogten. In La Gleize herinnert een museum aan de gevechten van december 1944.",
      "De streek trekt wandelaars en natuurliefhebbers, en dat ziet u aan de vele **gîtes, chalets en tweede verblijven**. De oudere huizen zijn gebouwd in natuursteen uit de omgeving, met een leien dak, en staan vaak tegen een helling of aan een beek.",
    ],
    bouw: {
      kop: "Stenen dorpshuizen en chalets in het bos",
      alineas: [
        "Een oud dorpshuis in La Gleize of Chevron heeft **dikke muren van breuksteen**. Zo'n muur neemt veel water op en geeft het traag af. Isoleert of bepleistert u de binnenkant, laat de muur dan eerst drogen. Anders zit het vocht opgesloten achter de nieuwe afwerking en krijgt u schimmel.",
        "Een chalet in het bos krijgt weinig zon en staat een groot deel van het jaar leeg. De lucht onder de bomen is koel en vochtig, en een huis dat de hele winter **onverwarmd stond**, voelt in het voorjaar klam aan. Om zo'n huis klaar te maken voor het seizoen, kiest u best een droger die ook in de koude werkt.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een chalet dat de hele winter leeg stond**: deze adsorptiedroger blijft vocht opnemen in een koud huis, zonder dat u eerst hoeft te stoken." },
      { key: "ttk350", waarom: "Voor een dorpshuis in La Gleize dat volledig vernieuwd wordt: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "teddh20", waarom: "Voor een kleinere vakantiewoning of één verdieping: deze bouwkachel van 20 kW op 400 V brengt de ruimte op temperatuur, zodat de droger goed werkt." },
      { key: "ttv4500", waarom: "Langs **een dikke muur in breuksteen**: de ventilator houdt de lucht in beweging, zodat de muur zijn vocht sneller afgeeft." },
    ],
    levering: {
      kop: "Leveren in Stoumont: via Luik en de vallei",
      alinea:
        "Naar Stoumont rijden we via Luik en dan het Amblèvedal in, samen ruim anderhalf uur. Bij de reservatie kiest u een leverdatum; **het precieze moment spreken we af**, zoals overal in Wallonië. Ligt de woning aan een bosweg of een steile oprit, meld dat dan vooraf. Zo weet de technieker hoe dicht hij kan komen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Stoumont: een lange voormiddag",
      alinea:
        "Heen en terug naar Aartselaar is ruim drie uur rijden. Hebt u een vakantiewoning in Stoumont en woont u zelf in Vlaanderen, dan kunt u een toestel meenemen op weg naar de Ardennen. **Bekijk vooraf de afhaaltarieven** en houd rekening met de rit om het terug te brengen.",
    },
    buren: ["aywaille", "spa", "stavelot", "trois-ponts"],
    faq: [
      {
        q: "Mag ik een breukstenen muur in Stoumont meteen aan de binnenkant isoleren?",
        a: "Niet zolang de muur nat is. Sluit u een vochtige stenen muur af met isolatie en een nieuwe afwerking, dan kan het vocht nergens heen en ontstaat er schimmel. Laat de muur eerst drogen en het restvocht meten.",
      },
      {
        q: "Mijn chalet ruikt muf na de winter. Is een droger dan genoeg?",
        a: "Voor vocht dat in de lucht en in de muren zit, wel. Komt het water van een lek of uit de grond, dan moet u die oorzaak eerst laten herstellen. Een adsorptiedroger werkt goed in zo'n koud huis.",
      },
      {
        q: "Kunnen jullie leveren aan een woning langs een bosweg?",
        a: "Meestal wel, maar meld het vooraf. Is de weg smal, onverhard of steil, dan kiest de technieker waar hij stopt en brengt hij de toestellen met een steekkar naar binnen. Na zware regen of sneeuw stemmen we de levering opnieuw met u af.",
      },
      {
        q: "Waar in Stoumont leveren jullie?",
        a: "In de hele gemeente: La Gleize, Chevron, Lorcé, Rahier, Stoumont en de gehuchten ertussen. De wegen tussen de dorpen kronkelen, dus geef bij de reservatie een volledig adres en eventueel een tip om de woning te vinden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lierneux",
    title: "Bouwdroger huren Lierneux, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lierneux? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lierneux",
    kicker: "Provincie Luik · het plateau langs de Lienne",
    rit: { afstand: "circa 185 km", tijd: "ongeveer twee uur" },
    intro: [
      "Lierneux ligt **op een hoogvlakte in het zuiden van de provincie Luik**, tegen de grens met de provincie Luxemburg. Vanuit Aartselaar rijdt u er ongeveer twee uur. Door de gemeente stroomt **de Lienne**, die verder noordwaarts in de Amblève uitmondt.",
      "Het is een landelijke gemeente met verspreide dorpen zoals Bra en Arbrefontaine, omringd door weilanden en bossen. U vindt er **hoeves in breuksteen**, dorpshuizen met leien daken en aan de rand van de dorpen ook nieuwere woningen.",
    ],
    bouw: {
      kop: "Hoeves op de hoogte, met een winter die lang duurt",
      alineas: [
        "Op het plateau is het kouder dan in Vlaanderen, en de winter duurt er langer. Een nieuwbouw of uitbreiding die in het najaar onder dak komt, staat daarna maanden in koude, vochtige lucht. Chape en pleisterwerk drogen dan nauwelijks vanzelf. **Wilt u in de winter verder werken, dan moet u verwarmen en ontvochtigen.**",
        "Bij **de oude hoeves** wordt de stal of schuur vaak bij het woongedeelte getrokken. Zo'n verbouwing brengt in één keer veel water in het gebouw: een nieuwe chape, nieuw pleisterwerk en soms een betonvloer. Dat vraagt een droger met voldoende capaciteit, en een vochtmeting voor de vloerlegger begint.",
      ],
    },
    toestellen: [
      { key: "teddh30", waarom: "**Voor een nieuwbouw op het plateau die in de winter verder moet**: deze bouwkachel van 30 kW brengt de ruimte op temperatuur. Hij werkt op krachtstroom van 400 V." },
      { key: "ttk650", waarom: "Voor een hoeve met een omgebouwde schuur en veel verse chape: 110 liter per dag, voor ruimtes tot 600 m³." },
      { key: "ttk350", waarom: "Voor een dorpshuis in Bra of Arbrefontaine dat verdieping per verdieping gerenoveerd wordt: 70 liter per dag, tot 400 m³." },
      { key: "radiaal2250", waarom: "**Over een grote, verse betonvloer in een verbouwde stal**: de radiaalventilator blaast gericht over het oppervlak, zodat de vloer gelijkmatig droogt." },
    ],
    levering: {
      kop: "Leveren in Lierneux: twee uur rijden, één afspraak",
      alinea:
        "Lierneux is voor ons een lange rit van ongeveer twee uur. Waar het kan, combineren we die met andere adressen in de streek. U kiest een leverdatum bij de reservatie, waarna **we de levering met u afspreken**, zoals bij elk adres in Wallonië. De technieker plaatst de toestellen en legt de afvoer naar buiten of naar een putje.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vier uur rijden",
      alinea:
        "Vanuit Lierneux bent u voor een rit naar ons afhaalpunt en terug ongeveer vier uur onderweg. Dat is een werkdag die u liever op de werf doorbrengt. **Met een droogpakket** plaatsen wij de toestellen en halen we ze na afloop weer op.",
    },
    buren: ["trois-ponts", "vielsalm", "manhay"],
    faq: [
      {
        q: "Kan ik in de winter verder bouwen op het plateau van Lierneux?",
        a: "Ja, als u verwarmt en ontvochtigt. Een bouwkachel brengt de ruimte op temperatuur, een droger haalt het vocht uit de lucht. Zonder die combinatie blijft een chape in een koude ruwbouw wekenlang nat en moet de vloerlegger wachten.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een omgebouwde schuur?",
        a: "Dat hangt af van het volume en van hoeveel nat werk er tegelijk gebeurt. Een grote schuur met een volledige chape vraagt vaak een grote droger en een ventilator. Geef bij de reservatie de oppervlakte en de hoogte door, dan stellen we de combinatie samen.",
      },
      {
        q: "Leveren jullie tot in Lierneux?",
        a: "Ja, al is het met ongeveer twee uur vanuit Aartselaar een van onze verste ritten. Daarom combineren we de levering waar het kan met andere adressen in de Ardennen en spreken we het tijdstip met u af.",
      },
      {
        q: "Waar laat de droger zijn water in een hoeve zonder afvoerputje?",
        a: "In de opvangbak, die u dan zelf leegmaakt, of via een slang naar buiten of naar een gootsteen. Op een werf met veel vocht is een slang handiger, anders loopt de bak een paar keer per dag vol. De technieker legt de afvoer bij de plaatsing.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "amel",
    title: "Bouwdroger huren Amel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Amel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Amel",
    kicker: "Provincie Luik · Eifeldorpen in het dal van de Amel",
    rit: { afstand: "circa 205 km", tijd: "ruim twee uur" },
    intro: [
      "Amel, in het Frans **Amblève**, ligt in de Belgische Eifel, in het Duitstalige deel van de provincie Luik. De gemeente bestaat uit dorpen op de hoogvlakte: **Amel, Heppenbach en Meyerode**, met daarrond gehuchten als Born, Deidenberg en Schoppen. Vanuit Aartselaar rijdt u er ruim twee uur.",
      "U vindt er vooral weiland, bos en verspreide hoeves. Het klimaat is dat van de hoge Ardennen, met **lange winters, veel neerslag en nachtvorst tot laat in het voorjaar**. Daardoor is de periode waarin de buitenlucht een werf helpt drogen hier korter dan in Vlaanderen.",
    ],
    bouw: {
      kop: "Oude hoeves met dikke muren, nieuwbouw in een kort bouwseizoen",
      alineas: [
        "Het oudere bouwwerk in Amel is **de Eifelhoeve**: woonhuis en stal onder één dak, met muren van breuksteen. Bij de verbouwing tot woning komt nieuwe pleister op een koude, dikke muur die zelf vocht vasthoudt. **De technieker meet bij de plaatsing** hoe nat de muur is. Zo weet u later wat bouwvocht was en wat de steen zelf meedraagt.",
        "Bij **nieuwbouw** bepaalt de kalender veel. Loopt de ruwbouw door tot in de herfst, dan moeten chape en pleisterwerk drogen in koude, vochtige maanden. Een onverwarmde woning op de hoogvlakte blijft dan ver onder 15 °C, de temperatuur waarboven een condensdroger goed werkt. **Een bouwkachel erbij of een adsorptiedroger** lost dat op.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning met verse chape.** Haalt tot 70 liter per dag uit de lucht in ruimtes tot ongeveer 400 m³, genoeg voor een volledig gelijkvloers." },
      { key: "teddh30", waarom: "**Voor een winterwerf op de hoogvlakte**, waar een onverwarmde woning wekenlang koud blijft. De kachel levert 30 kW en vraagt een 400 V-aansluiting (krachtstroom)." },
      { key: "revolution", waarom: "Voor **een koude stal of schuur die woonruimte wordt**. Deze adsorptiedroger neemt ook vocht op waar het voor een condensdroger te koud is." },
      { key: "ttv4500", waarom: "Langs **een dikke breuksteenmuur** blijft vochtige lucht hangen. De ventilator brengt die lucht in beweging, zodat de droger ze kan opnemen." },
    ],
    levering: {
      kop: "Leveren in Amel: een lange rit, goed gepland",
      alinea:
        "Amel ligt **ruim twee uur** van ons magazijn in Aartselaar, via Luik, Verviers en de A27. U kiest een leverdatum bij de reservatie. In Wallonië leveren we **op afspraak**, en we combineren de rit met andere adressen in de Oostkantons. Zijn er sneeuw of ijzel voorspeld, dan bellen we vooraf. Meld ook of de bestelwagen tot aan de hoeve kan, want niet elke oprit is verhard.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim vier uur onderweg",
      alinea:
        "Een toestel afhalen betekent ruim twee uur heen en ruim twee uur terug, en bij het terugbrengen nog eens hetzelfde. Een bouwdroger moet bovendien **rechtop vervoerd** worden. Kiest u voor levering, dan plaatst de technieker de toestellen en **meet hij bij de start en bij de ophaling**.",
    },
    buren: ["buetgenbach", "buellingen", "sankt-vith", "weismes"],
    faq: [
      {
        q: "Werkt een bouwdroger ook in een koude Eifelhoeve in de winter?",
        a: "Een condensdroger verliest onder 15 °C duidelijk rendement, en een onverwarmde hoeve in Amel is in de winter vaak kouder. Daarom combineren we hier een droger met een elektrische bouwkachel, of kiezen we de adsorptiedroger die ook in de kou blijft werken. Vermeld bij de reservatie of het gebouw verwarmd is.",
      },
      {
        q: "Leveren jullie ook in de kleine gehuchten zoals Born of Schoppen?",
        a: "Ja, we leveren in de hele gemeente Amel, ook in de gehuchten en bij losse hoeves. Geef bij de reservatie door hoe de toegang is. Bij een smalle veldweg of een onverharde oprit neemt de technieker dan een steekkar mee.",
      },
      {
        q: "Hoe lang duurt de rit van Aartselaar naar Amel?",
        a: "Reken op ruim twee uur, en langer bij file rond Luik of winterweer op de hoogvlakte. U kiest een leverdatum bij de reservatie en we spreken het uur van de levering met u af, zodat u niet de hele dag hoeft te wachten.",
      },
      {
        q: "Hoe droog ik een verbouwde stal die woonruimte wordt?",
        a: "Houd de ruimte zo goed mogelijk gesloten, breng ze met een bouwkachel op temperatuur en laat een droger het vocht uit de lucht halen. Oude stalmuren van breuksteen geven hun water traag af, dus reken op weken. De meting bij de start geeft u een vergelijkingspunt voor later.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "buellingen",
    title: "Bouwdroger huren Büllingen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Büllingen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Büllingen",
    kicker: "Provincie Luik · Oostkantons tegen de Duitse grens",
    rit: { afstand: "circa 210 km", tijd: "ruim twee uur" },
    intro: [
      "Büllingen, in het Frans **Bullange**, is een uitgestrekte Duitstalige gemeente in de Oostkantons, **tegen de Duitse grens**. Ze bestaat uit een reeks dorpen, waaronder **Büllingen, Rocherath, Krinkelt, Mürringen, Honsfeld en Manderfeld**, met weiland en sparrenbos ertussen. Vanuit Aartselaar bent u er ruim twee uur onderweg.",
      "De dorpen liggen **hoog en open** aan de rand van de Eifel, met wind, sneeuw en vorst en een winter die langer duurt dan in Vlaanderen. Rocherath en Krinkelt werden tijdens de **Slag om de Ardennen** zwaar getroffen. Veel huizen daar zijn na de oorlog heropgebouwd.",
    ],
    bouw: {
      kop: "Heropgebouwde dorpen en nieuwbouw in de wind",
      alineas: [
        "In de dorpen staan veel **woningen uit de wederopbouw**. Ze zijn degelijk gebouwd, maar zonder de spouw of vochtkering van een hedendaags huis. Wie zo'n woning isoleert en opnieuw bepleistert, sluit het vocht uit de oude muur in achter een nieuwe laag. **Laat daarom eerst drogen en werk pas daarna af**, anders verschijnen er later vlekken achter de verf.",
        "Bij **nieuwbouw** op de open hoogvlakte weegt het weer het zwaarst. Wordt een ruwbouw pas in de herfst wind- en waterdicht, dan heeft hij vaak wekenlang regen en sneeuw gekregen. Chape en binnenmuren zitten dan vol water, en buiten is het te koud om met open ramen te drogen. **Sluit de woning af** en droog met een bouwdroger, zo nodig met een kachel erbij.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwbouw die een natte herfst open heeft gestaan.** Met 110 liter per dag en een bereik tot ongeveer 600 m³ is hij gemaakt voor een doorweekte ruwbouw." },
      { key: "teddh30", waarom: "**Voor een woning zonder verwarming terwijl het buiten vriest.** De kachel brengt de ruimte op een temperatuur waarbij de droger goed werkt. Hij vraagt een 400 V-aansluiting." },
      { key: "ttk170", waarom: "**Voor één kamer in een woning uit de wederopbouw** die opnieuw bepleisterd wordt. Een compact toestel van 0,75 kW dat op een standaard stopcontact draait." },
      { key: "radiaal2250", waarom: "Blaast gericht over **een natte chape**, zodat de vloer gelijkmatig droogt en er geen natte hoek achterblijft." },
    ],
    levering: {
      kop: "Leveren in Büllingen: van Manderfeld tot Rocherath",
      alinea:
        "Büllingen ligt **ruim twee uur** van Aartselaar, via Luik, Verviers en de A27. Het is een van onze langste ritten, en daarom combineren we ze met andere adressen in de streek. U kiest een leverdatum bij de reservatie, en het uur spreken we met u af. Woont u in een afgelegen dorp langs de grens, vermeld dat dan, zodat de technieker zijn route kan plannen.",
    },
    afhalen: {
      kop: "Zelf afhalen: twee lange ritten",
      alinea:
        "Heen en terug naar ons afhaalpunt in Aartselaar bent u **ruim vier uur** onderweg, nog zonder het laden. Na de huurperiode rijdt u diezelfde afstand opnieuw om het toestel terug te brengen. **Laten leveren is hier bijna altijd de betere keuze.**",
    },
    buren: ["buetgenbach", "amel", "sankt-vith"],
    faq: [
      {
        q: "Mijn nieuwbouw in Büllingen stond de hele herfst open. Hoe nat is die?",
        a: "Vaak natter dan u denkt. Regen en sneeuw op een open ruwbouw trekken diep in de blokken en de chape. De technieker meet bij de plaatsing hoeveel vocht er in vloer en muren zit, en op basis daarvan bepalen we het formaat droger en de duur van het pakket.",
      },
      {
        q: "Kan ik drogen als het buiten vriest?",
        a: "Ja, zolang de woning gesloten is. Vorst buiten is geen bezwaar, want koude buitenlucht bevat weinig vocht. Binnen moet het wel warm genoeg zijn: onder 15 °C verliest een condensdroger rendement. Is er nog geen verwarming, dan zetten we er een elektrische bouwkachel bij.",
      },
      {
        q: "Moet ik na het isoleren van een oud huis eerst laten drogen?",
        a: "Ja, vooral bij een muur zonder vochtkering. Sluit u het vocht in achter isolatie en nieuwe pleister, dan zoekt het later een uitweg en krijgt u vlekken of schimmel. Laat de oude muur en de nieuwe pleister eerst drogen en laat meten voor u schildert.",
      },
      {
        q: "Leveren jullie tot in de grensdorpen zoals Manderfeld en Honsfeld?",
        a: "Ja, we leveren in de hele gemeente Büllingen, ook in de dorpen tegen de Duitse grens. Omdat het een lange rit is, plannen we die adressen samen. U kiest een leverdatum en we spreken het uur van de levering met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "buetgenbach",
    title: "Bouwdroger huren Bütgenbach, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bütgenbach? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bütgenbach",
    kicker: "Provincie Luik · het stuwmeer aan de rand van de Hoge Venen",
    rit: { afstand: "circa 200 km", tijd: "ongeveer twee uur" },
    intro: [
      "Bütgenbach, in het Frans **Butgenbach**, ligt in de Duitstalige Oostkantons, **aan de oostrand van de Hoge Venen**. De gemeente is bekend om het **stuwmeer van Bütgenbach** op de Warche. Naast Bütgenbach zelf horen de dorpen Elsenborn, Weywertz, Nidrum en Berg erbij, en bij Elsenborn ligt een militair kamp. Vanuit Aartselaar rijdt u er ongeveer twee uur.",
      "De Hoge Venen beginnen vlak achter de gemeentegrens, en dat merkt u aan het klimaat: **veel neerslag, mist, sneeuw en strenge nachtvorst**. Rond het meer staan vakantiewoningen en appartementen, in de dorpen vooral woonhuizen en hoeves.",
    ],
    bouw: {
      kop: "Vakantiewoningen bij het meer en huizen op de natte hoogvlakte",
      alineas: [
        "Rond het stuwmeer staan **vakantiewoningen en tweede verblijven** die een deel van het jaar leegstaan. Bleef zo'n woning de hele winter onverwarmd en gesloten, dan zijn de muren in het voorjaar vaak klam, ruikt de kelder muf of zit er **schimmel achter de kasten**. Droog bij een opfrisbeurt of verbouwing eerst de ruimte, en schilder pas daarna.",
        "In de dorpen op de hoogvlakte is **de grond nat** door de neerslag en het veen in de buurt. Een kelder of gelijkvloers zonder goede vochtkering neemt dat vocht op. Bij een renovatie meet de technieker of het om **bouwvocht of vocht van onderuit** gaat. Het eerste lost een droger op, voor het tweede moet de muur zelf aangepakt worden.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een vakantiewoning of appartement bij het meer** dat na de winter klam is. Een compacte droger die op een standaard stopcontact werkt." },
      { key: "revolution", waarom: "Voor **een koude kelder op de natte hoogvlakte**. De adsorptiedroger blijft werken waar een condensdroger door de kou terugvalt." },
      { key: "ttk350", waarom: "Voor **een woning die per verdieping gerenoveerd wordt**, met nieuwe pleister en chape. Haalt tot 70 liter per dag weg, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "Brengt **een onverwarmd huis in Elsenborn** eerst op temperatuur. Met 20 kW is hij kleiner dan de 30 kW-kachel, maar ook hij vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Bütgenbach: via de A27, op afspraak",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer twee uur**, via Luik en Verviers en dan de A27 richting Malmedy. U kiest een leverdatum bij de reservatie, en het uur van de levering spreken we met u af. Gaat het om een vakantiewoning waar u niet altijd bent, **laat dan weten wie de deur opent**. De technieker plaatst, stelt in en meet in het bijzijn van iemand die de woning kent.",
    },
    afhalen: {
      kop: "Afhalen vanuit Bütgenbach: reken op vier uur rijden",
      alinea:
        "Naar ons afhaalpunt in Aartselaar en terug bent u **ongeveer vier uur** onderweg. Woont u in Vlaanderen en hebt u een vakantiewoning bij het meer, dan kan afhalen op weg naar de Oostkantons wel passen. **Vervoer een bouwdroger altijd rechtop.**",
    },
    buren: ["buellingen", "amel", "weismes"],
    faq: [
      {
        q: "Onze vakantiewoning bij het stuwmeer is na de winter klam. Helpt een droger?",
        a: "Ja, voor vocht dat zich in een gesloten, onverwarmde woning heeft opgebouwd. Verwarm de woning, houd de ramen dicht en laat een droger een week of twee draaien. Komt de schimmel terug op dezelfde plek, dan is er een lek of een koudebrug, en dat lost een droger niet op.",
      },
      {
        q: "Kan de technieker leveren als ik niet zelf aanwezig ben?",
        a: "Er moet iemand zijn die de deur opent en de woning kent; een buur of een beheerder volstaat. De technieker plaatst het toestel, stelt het in en doet een vochtmeting bij de start. Spreek bij de reservatie af wie er is, dan weet hij bij wie hij moet aanbellen.",
      },
      {
        q: "Hoe ver is het van Aartselaar naar Bütgenbach?",
        a: "Ongeveer tweehonderd kilometer, een rit van zo'n twee uur via Luik, Verviers en de A27. Omdat het een van onze verste bestemmingen is, plannen we de leveringen in de Oostkantons samen en spreken we het leveruur vooraf met u af.",
      },
      {
        q: "Waarom is mijn kelder op de hoogvlakte altijd vochtig?",
        a: "De streek rond de Hoge Venen krijgt veel neerslag en de grond is er nat. Een kelder zonder goede vochtkering neemt dat vocht van buitenaf op. Een droger haalt bouwvocht na een renovatie weg, maar komt het vocht steeds terug, dan zoekt de technieker eerst de oorzaak.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sankt-vith",
    title: "Bouwdroger huren Sankt Vith, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sankt Vith? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sankt Vith",
    kicker: "Provincie Luik · het centrum van de Belgische Eifel",
    rit: { afstand: "circa 215 km", tijd: "ruim twee uur" },
    intro: [
      "Sankt Vith, in het Frans **Saint-Vith**, is het centrum van **het zuiden van de Oostkantons**, met scholen, winkels en diensten voor de dorpen eromheen. Tijdens de **Slag om de Ardennen** werd de stad grotendeels verwoest. De **Büchelturm** is een van de weinige oude gebouwen die overeind bleven.",
      "Ook de dorpen Recht, Schönberg, Crombach en Lommersweiler horen bij de gemeente. Het landschap is dat van de Eifel: een glooiende hoogvlakte met weiland en bos, en **lange, koude winters**. Vanuit Aartselaar rijdt u er ruim twee uur.",
    ],
    bouw: {
      kop: "Een stad uit de wederopbouw en dorpen van breuksteen",
      alineas: [
        "Het centrum werd **na de oorlog opnieuw opgebouwd**, en veel woningen en winkelpanden dateren uit de jaren vijftig. Ze zijn nu toe aan **een grondige renovatie**: isolatie, nieuwe pleister, een nieuwe badkamer. Woont u tijdens de werken in het huis, dan hebt u een droger nodig die op een standaard stopcontact draait en weinig plaats inneemt.",
        "In de dorpen staan **oude hoeves van breuksteen**, en daarnaast veel nieuwbouw. Beide drogen in het koude seizoen traag. Bij de hoeve houdt **de dikke stenen muur** zijn water vast, bij de nieuwbouw geven **chape en pleister in een koude woning** nauwelijks vocht af zonder hulp.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een renovatie in een woning uit de wederopbouw.** Haalt tot 50 liter per dag weg en is compact genoeg om naar de bovenverdieping te dragen." },
      { key: "ttk350", waarom: "Voor **nieuwbouw in Recht of Schönberg** met verse chape op het hele gelijkvloers: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "**Voor een koude werf in januari.** De kachel brengt een onverwarmde woning boven 15 °C, waar de droger pas goed rendeert. Vraagt een 400 V-aansluiting." },
      { key: "ttv4500", waarom: "In **een hoeve met dikke muren** blijft vochtige lucht in de hoeken hangen. De ventilator stuurt die lucht naar de droger." },
    ],
    levering: {
      kop: "Leveren in Sankt Vith: een lange rit, samen gepland",
      alinea:
        "Sankt Vith ligt **ruim twee uur** van ons magazijn, aan het einde van de A27 voorbij Malmedy. We rijden die afstand niet voor één toestel heen en terug, maar **combineren de leveringen in de Oostkantons**. U kiest een leverdatum, het uur spreken we af. De technieker plaatst de toestellen per droogzone, stelt ze in en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sankt Vith",
      alinea:
        "Afhalen in Aartselaar betekent **ruim vier uur rijden**, en dat twee keer: bij het ophalen en bij het terugbrengen. **Levering ligt hier meer voor de hand**, ook omdat u dan bij de ophaling een tweede meting krijgt. Die toont of de vloer klaar is voor de vloerder.",
    },
    buren: ["amel", "buellingen", "burg-reuland"],
    faq: [
      {
        q: "Ik renoveer een huis uit de jaren vijftig in het centrum. Waar let ik op?",
        a: "Let op het vocht dat in de oude muren zit voor u isoleert en afwerkt. Veel woningen uit de wederopbouw hebben geen spouw en geen goede vochtkering. Laat de muren en de nieuwe pleister eerst drogen en laat meten, anders komt het vocht later terug achter de afwerking.",
      },
      {
        q: "Hoe lang droogt een chape in een koude nieuwbouw in de Eifel?",
        a: "Zonder hulp duurt het lang, want in een onverwarmde woning geeft een chape weinig vocht af. Met een droger en zo nodig een kachel gaat het merkbaar sneller. De vloerder bepaalt de grenswaarde, en de technieker meet bij de ophaling zodat u een cijfer kunt doorgeven.",
      },
      {
        q: "Kunnen we in het huis blijven wonen terwijl de droger draait?",
        a: "Ja, bij een renovatie per kamer of per verdieping is dat de normale gang van zaken. Houd de deur van de droogruimte dicht, dan werkt het toestel op die ruimte en niet op het hele huis. De compacte droger draait op een standaard stopcontact.",
      },
      {
        q: "Rijden jullie in de winter ook naar Sankt Vith als het sneeuwt?",
        a: "Ja, maar we volgen het weerbericht. Zijn er sneeuw of ijzel voorspeld op de hoogvlakte, dan bellen we vooraf en verplaatsen we de levering zo nodig. Liever een paar uur later dan een bestelwagen die op een helling vast komt te zitten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "burg-reuland",
    title: "Bouwdroger huren Burg-Reuland, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Burg-Reuland? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Burg-Reuland",
    kicker: "Provincie Luik · de Our-vallei op de drielandengrens",
    rit: { afstand: "circa 230 km", tijd: "ongeveer tweeënhalf uur" },
    intro: [
      "Burg-Reuland is de **zuidelijkste gemeente van de Duitstalige Gemeenschap**. Ze ligt in de **vallei van de Our**, de rivier die hier de grens met Duitsland vormt, en bij Ouren komen België, Luxemburg en Duitsland samen. Boven het dorp Reuland staan de **ruïnes van de burcht** waaraan de gemeente haar naam dankt.",
      "De gemeente bestaat uit **Reuland en Thommen**, met een reeks kleine dorpen en gehuchten. Ze is landelijk en dunbevolkt, met hoeves, vakantiewoningen en enkele nieuwe verkavelingen. Aan de westkant grenst ze aan Gouvy in de provincie Luxemburg. Vanuit Aartselaar rijdt u er ongeveer tweeënhalf uur.",
    ],
    bouw: {
      kop: "Hoeves in het dal en woningen op de koude helling",
      alineas: [
        "Het oudere bouwwerk is **de Eifelhoeve van breuksteen**, vaak met een leien dak. Wie zo'n hoeve verbouwt, heeft te maken met **muren van een halve meter of meer** die hun vocht traag afgeven. In het dal van de Our ligt de grond dicht bij het water, en een gelijkvloers of kelder is daar van nature fris en vochtig.",
        "Op de hellingen erboven gaat het vaker om **nieuwbouw en vakantiewoningen**. Daar remt vooral **de lange, koude winter**. Een woning die in de herfst klaar is voor de chape, staat dan weken in een temperatuur waarbij pleister en vloer nauwelijks drogen. Met een droger en een kachel erbij blijft de planning van vloerder en schilder haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een verbouwde hoeve met nieuwe chape** in het woongedeelte. Haalt tot 70 liter per dag weg, in ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een koude kelder of een fris gelijkvloers in het dal**, waar een condensdroger te weinig rendement haalt. Deze adsorptiedroger werkt ook bij lage temperaturen." },
      { key: "teddh20", waarom: "**Voor een vakantiewoning die in de winter afgewerkt wordt.** De kachel van 20 kW brengt de ruimte op temperatuur, zodat de droger zijn werk kan doen. Vraagt een 400 V-aansluiting." },
      { key: "radiaal2250", waarom: "Blaast droge lucht gericht langs **een oude stenen muur of over een natte vloer**, waar het vocht het langst blijft zitten." },
    ],
    levering: {
      kop: "Leveren in Burg-Reuland: onze verste rit in de provincie",
      alinea:
        "Burg-Reuland is **ons verste adres in de provincie Luik**: ongeveer tweeënhalf uur rijden via Luik, Verviers en de A27, tot voorbij Sankt Vith. Daarom combineren we de rit met andere adressen in het zuiden van de Oostkantons. U kiest een leverdatum en we spreken het uur met u af. Meld vooraf of de bestelwagen tot aan het huis kan; in de smalle dalweggetjes lukt dat niet altijd.",
    },
    afhalen: {
      kop: "Afhalen vanuit Burg-Reuland: vijf uur rijden",
      alinea:
        "Heen en terug naar Aartselaar bent u **ongeveer vijf uur** onderweg, en dat twee keer per huurperiode. Dat raden we af. **Laat de toestellen leveren**: de technieker meet dan bij de start hoe nat de muren zijn, en bij een breuksteenhoeve is dat het eerste wat u wilt weten.",
    },
    buren: ["sankt-vith", "gouvy"],
    faq: [
      {
        q: "Leveren jullie tot in Burg-Reuland, zo ver van Antwerpen?",
        a: "Ja, de gemeente valt in ons leveringsgebied. Het is wel onze langste rit in de provincie, dus we plannen de leveringen in de streek samen en spreken het leveruur met u af. Vermeld bij de reservatie hoe de toegang tot uw huis is.",
      },
      {
        q: "Hoe droog ik een breuksteenhoeve in de Our-vallei na een verbouwing?",
        a: "Houd de ruimte gesloten, zet een droger per zone en zo nodig een kachel, want zo'n hoeve is in het koude seizoen fris. Dikke stenen muren geven hun water traag af; reken dus eerder op weken dan op dagen. De meting bij de start en bij de ophaling toont het verschil.",
      },
      {
        q: "Is mijn vochtige kelder in het dal bouwvocht of grondwater?",
        a: "Dat meet de technieker als eerste bij de plaatsing. Bouwvocht na een renovatie verdwijnt met een droger. Komt het vocht na elke regenperiode terug langs de vloer of de muur aan de bergkant, dan komt het van buiten en lost drogen alleen het probleem niet op.",
      },
      {
        q: "Hebben jullie ook een pagina voor Gouvy, net over de provinciegrens?",
        a: "Ja, Gouvy in de provincie Luxemburg grenst aan Burg-Reuland en heeft een eigen pagina. Voor de levering speelt de provinciegrens geen rol: beide gemeenten liggen op dezelfde lange rit, en we plannen ze vaak samen.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
