import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "marche-en-famenne",
    title: "Bouwdroger huren Marche-en-Famenne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Marche-en-Famenne? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Marche-en-Famenne",
    kicker: "Provincie Luxemburg · de hoofdplaats van de Famenne",
    rit: { afstand: "circa 150 km", tijd: "bijna twee uur" },
    intro: [
      "Marche-en-Famenne is **de centrumstad van de Famenne**, de laagte tussen het Condroz en de Ardennen. De stad ligt aan de N4 tussen Namen en Aarlen en heeft scholen, een ziekenhuis en bedrijvenzones. Vanuit Aartselaar zijn we er in bijna twee uur.",
      "Tot de gemeente horen ook Marloie, Waha, Aye, Hargimont, On, Humain, Roy en Verdenne. In die dorpen staan **oude hoeves in natuursteen** naast nieuwe verkavelingen. Waha heeft een bekende romaanse kerk.",
    ],
    bouw: {
      kop: "Zware grond en dikke muren van natuursteen",
      alineas: [
        "De Famenne ligt op **schist**, een gesteente dat verweert tot zware, slecht doorlatende grond. Regenwater zakt er traag weg, waardoor kelders en kruipruimtes lang vochtig blijven. Na een renovatie wilt u dus weten of het vocht uit de nieuwe vloer komt of van buitenaf. De technieker meet dat bij de plaatsing.",
        "In oude hoeves en dorpshuizen zit veel kalksteen uit de streek. **Een dikke stenen muur** geeft het water van nieuw pleisterwerk maar langzaam af. In de nieuwbouwwijken gaat het meestal om chape en gipspleister die droog moeten zijn voordat de vloerder of de schilder begint.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning aan de rand van Marche** met verse chape op het gelijkvloers. Hij haalt tot 70 liter per dag uit de lucht in ruimtes tot 400 m³." },
      { key: "ttk650", waarom: "Voor **een verbouwde hoeve in Aye of Waha** waar meerdere ruimtes tegelijk drogen: 110 liter per dag, voor ruimtes tot 600 m³." },
      { key: "revolution", waarom: "**Voor een vochtige kruipruimte.** De adsorptiedroger staat buiten de ruimte en blaast droge lucht via slangen naar plekken waar geen gewone droger past." },
      { key: "teddh30", waarom: "Brengt **een onverwarmde hoeve** in de winter boven 15 °C, zodat de condensdroger zijn werk kan doen. Deze kachel vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Marche: via de E411 en de N4",
      alinea:
        "We rijden via Brussel en de E411 naar Namen en nemen daar de N4 naar het zuiden. Dat is **bijna twee uur rijden**, daarom bundelen we de ritten naar de Famenne. U kiest een leverdatum bij de reservatie en we spreken het uur met u af. De technieker zet de toestellen per ruimte, meet het vocht bij de start en toont hoe u de afvoerslang controleert.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar loont vanuit Marche zelden",
      alinea:
        "Heen en terug bent u **bijna vier uur onderweg**, zonder file. Voor één toestel kost dat u een halve werkdag. Bij een levering krijgt u bovendien de plaatsing en de vochtmeting erbij.",
    },
    buren: ["hotton", "nassogne", "rochefort", "somme-leuze"],
    faq: [
      {
        q: "Waarom blijft mijn kelder in de Famenne zo lang vochtig?",
        a: "De Famenne ligt op schist die verweert tot zware, dichte grond. Water zakt er traag weg en blijft tegen keldermuren en onder vloeren staan. Een droger haalt het bouwvocht uit een nieuwe vloer of pleisterlaag, maar vocht dat telkens van buiten terugkomt, lost u er niet blijvend mee op.",
      },
      {
        q: "Leveren jullie ook in Marloie, Hargimont en On?",
        a: "Ja, wij leveren in alle deelgemeenten van Marche-en-Famenne. Geef bij de reservatie het volledige adres op en meld een smalle oprit of een lage hoevepoort. Dan weet de technieker vooraf waar hij kan uitladen.",
      },
      {
        q: "Hoe droog ik een verbouwde hoeve van natuursteen?",
        a: "Houd de ramen dicht, zet een droger in de grootste ruimte en eventueel een tweede in de verste kamer. Een dikke kalksteenmuur geeft zijn water langzaam af, dus reken op enkele weken. De meting bij de start dient als vergelijkingspunt bij de ophaling.",
      },
      {
        q: "Is Marche niet te ver voor een bouwdroger uit de provincie Antwerpen?",
        a: "Het is een van onze langere ritten, bijna twee uur enkele reis. Daarom plannen we de leveringen in de Famenne samen en spreken we het levermoment met u af. De werkwijze blijft dezelfde: plaatsing, vochtmeting bij de start en ophaling.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "durbuy",
    title: "Bouwdroger huren Durbuy, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Durbuy? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Durbuy",
    kicker: "Provincie Luxemburg · het stadje aan de Ourthe",
    rit: { afstand: "circa 155 km", tijd: "bijna twee uur" },
    intro: [
      "Het oude Durbuy is **een klein stadje aan de Ourthe**, met smalle straatjes van natuursteen, een kasteel en veel restaurants en logies. De gemeente reikt verder dan dat centrum: ook Barvaux, Bomal, Grandhan, Septon, Tohogne, Villers-Sainte-Gertrude en Wéris horen erbij.",
      "Bij Bomal stroomt de Aisne in de Ourthe, en rond Wéris staan de bekende megalieten. Door het toerisme telt de gemeente **veel gîtes en tweede verblijven**. Eigenaars verbouwen die meestal buiten het seizoen. Vanuit Aartselaar rijden we er in bijna twee uur naartoe.",
    ],
    bouw: {
      kop: "Stenen huizen in het dal en gîtes die leeg staan",
      alineas: [
        "In het centrum en in de dorpen langs de rivier staan **huizen van natuursteen zonder vochtkering**. Bij hoog water op de Ourthe kunnen lager gelegen kelders en gelijkvloersen nat worden. Eerst moet het water weg. Daarna controleert de technieker of er nog vocht van onderuit komt, en pas dan stelt hij de toestellen in.",
        "Een vakantiewoning die de hele winter leeg en onverwarmd staat, heeft koude muren. Vers pleisterwerk droogt daar nauwelijks. Renoveert u tussen twee seizoenen, dan moet de woning droog zijn voor de eerste gasten komen. **Een droger met een kachel erbij** en een vochtmeting bij de ophaling maken die planning haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na wateroverlast in een woning aan de Ourthe.** Met 110 liter per dag haalt hij het meeste vocht weg voordat het verder in de muren trekt." },
      { key: "radiaal2250", waarom: "Voor **een natte vloer in Barvaux of Bomal**. Hij blaast 2 250 m³ lucht per uur gericht over de tegels en in de hoeken, waar het water het langst blijft." },
      { key: "ttk170", waarom: "**Voor een gîte of studio in het oude stadje.** Compact genoeg voor een smalle deur of trap, en goed voor ruimtes tot 250 m³." },
      { key: "teddh20", waarom: "Brengt een vakantiewoning die **de hele winter onverwarmd** stond op temperatuur, zodat de droger rendeert. Deze kachel vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Durbuy: een van onze langere ritten",
      alinea:
        "Durbuy ligt **bijna twee uur rijden** van Aartselaar. We plannen de leveringen in het Ourthedal samen: u kiest een leverdatum en we spreken het uur met u af. Woont u er zelf niet, laat ons dan weten **wie de sleutel heeft**. De technieker plaatst de toestellen, meet en laat een korte uitleg achter voor wie ze opvolgt.",
    },
    afhalen: {
      kop: "Zelf afhalen: heen en terug een halve dag",
      alinea:
        "Een rit naar Aartselaar en terug kost vanuit Durbuy **bijna vier uur**. Woont u in Vlaanderen en rijdt u toch naar uw tweede verblijf, dan kunt u het toestel onderweg ophalen. Vervoer een droger altijd **rechtop**.",
    },
    buren: ["hotton", "erezee", "somme-leuze"],
    faq: [
      {
        q: "Ik heb een tweede verblijf in Durbuy maar woon in Vlaanderen. Hoe regel ik dat?",
        a: "U reserveert zelf en geeft het adres van de woning in Durbuy op, met de naam van wie ter plaatse de deur opent. Dat kan een buur, een aannemer of een beheerder zijn. De technieker plaatst de toestellen, meet het vocht en laat uitleg achter.",
      },
      {
        q: "Mijn kelder aan de Ourthe stond onder water. Wanneer kan de droger komen?",
        a: "Zodra het staande water en het slib weg zijn. Een droger dient voor het vocht dat daarna in de muren en de vloer achterblijft. Vermeld bij de reservatie hoe hoog het water stond, dan brengt de technieker een droger en een ventilator mee.",
      },
      {
        q: "Hoe krijg ik een gîte voor het nieuwe seizoen droog na een renovatie?",
        a: "Neem de droging op in uw renovatieplanning in plaats van ze als laatste stap te zien. Vers pleisterwerk in een koude woning heeft al snel twee tot drie weken nodig, met een kachel erbij vaak minder. De meting bij de ophaling toont of de schilder kan beginnen.",
      },
      {
        q: "Rijden jullie ook tot de hoger gelegen dorpen zoals Wéris en Villers-Sainte-Gertrude?",
        a: "Ja, wij leveren in de hele gemeente Durbuy, ook in de dorpen boven het dal. Meld bij de reservatie of uw woning aan een steile of onverharde weg ligt, zodat de technieker weet hoe hij tot aan de deur geraakt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hotton",
    title: "Bouwdroger huren Hotton, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hotton? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hotton",
    kicker: "Provincie Luxemburg · Ourthedal en grotten",
    rit: { afstand: "circa 160 km", tijd: "bijna twee uur" },
    intro: [
      "Hotton ligt **in het dal van de Ourthe**, tussen Durbuy en La Roche-en-Ardenne. Het dorp is vooral bekend om de grotten van Hotton, die het water in de kalksteen onder de heuvels heeft uitgeschuurd. Vanuit Aartselaar rijden we er in bijna twee uur naartoe.",
      "Ook Melreux, Hampteau en Fronville horen bij de gemeente. U vindt er **oude dorpskernen in natuursteen** en steeds meer nieuwe woningen langs de wegen naar Marche en Érezée.",
    ],
    bouw: {
      kop: "Kalksteen onder de grond, de rivier in het dal",
      alineas: [
        "Kalksteen laat water door. Regen zakt erin weg en zoekt zich een weg langs spleten en holtes, zoals de grotten tonen. Bij een woning op de helling komt **vocht daardoor soms op een onverwachte plek** binnen. De technieker meet bij de plaatsing waar het vocht zit en zet de droger daar.",
        "Beneden in het dal, dicht bij de Ourthe, kunnen kelders en gelijkvloersen bij hoog water nat worden. Oude huizen van natuursteen zonder vochtkering geven dat water langzaam af. Na de opknapbeurt helpt **een ventilator tegen de natste muur** om de vochtige lucht daar weg te blazen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis in Hotton of Melreux** dat u verdieping per verdieping opknapt: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "ttv4500", waarom: "Blaast **de vochtige luchtlaag weg van een dikke kalksteenmuur**, zodat de droger het vocht sneller opneemt." },
      { key: "ttk650", waarom: "**Na hoog water in een woning dicht bij de Ourthe.** Met 110 liter per dag en een bereik tot 600 m³ dekt hij een volledig gelijkvloers." },
      { key: "revolution", waarom: "Voor **een zwevende vloer of een geïsoleerde wand** die nat werd. Hij blaast droge lucht via slangen onder de vloer of achter de wand, zonder dat u iets moet uitbreken." },
    ],
    levering: {
      kop: "Leveren in Hotton: via de Famenne naar het Ourthedal",
      alinea:
        "Onze route loopt via de E411 en de N4 tot Marche, en daar dalen we af naar de Ourthe. Reken op **bijna twee uur** vanuit Aartselaar. Bij de reservatie kiest u de leverdatum; het uur leggen we samen met u vast. De technieker plaatst en regelt de toestellen en **meet het vocht bij de start**, zodat u bij de ophaling kunt vergelijken.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een lange rit",
      alinea:
        "Naar ons afhaalpunt in Aartselaar en terug bent u vanuit Hotton **bijna vier uur** onderweg. Dat loont alleen als u toch in de buurt van Antwerpen moet zijn. Anders is een levering eenvoudiger, met plaatsing en meting erbij.",
    },
    buren: ["durbuy", "erezee", "marche-en-famenne", "rendeux"],
    faq: [
      {
        q: "Mijn huis staat op kalksteen. Waarom komt er vocht door de achtermuur?",
        a: "Kalksteen laat water door langs spleten, en op een helling loopt dat water naar de laagste muur. Dat is geen bouwvocht maar vocht van buitenaf. Een droger helpt na een renovatie, maar tegen water dat telkens terugkomt is drainage of een vochtkering nodig.",
      },
      {
        q: "Werken jullie ook in Melreux en Hampteau?",
        a: "Ja, die dorpen horen bij Hotton en wij leveren er, net als in de rest van de gemeente. Vermeld bij de reservatie of uw woning aan de rivier ligt of hogerop, want dat bepaalt welke toestellen de technieker meebrengt.",
      },
      {
        q: "Hoe lang blijft een droger staan na hoog water op de Ourthe?",
        a: "Dat hangt af van hoe hoog en hoe lang het water stond. Een tegelvloer op chape en muren die tot kniehoogte nat zijn, vragen vaak twee tot vier weken. De technieker meet bij de start en bij de ophaling, zodat u weet wanneer herstellen zin heeft.",
      },
      {
        q: "Moet ik thuis zijn als de technieker komt?",
        a: "Iemand moet de deur openen en tonen waar het vocht zit. Dat hoeft u niet zelf te zijn: een aannemer of een buur kan dat ook. Omdat we het uur vooraf met u afspreken, hoeft niemand de hele dag te wachten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "la-roche-en-ardenne",
    title: "Bouwdroger huren La Roche-en-Ardenne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in La Roche-en-Ardenne? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in La Roche-en-Ardenne",
    kicker: "Provincie Luxemburg · het stadje in de Ourthebocht",
    rit: { afstand: "circa 175 km", tijd: "ongeveer twee uur" },
    intro: [
      "La Roche-en-Ardenne ligt **in een diepe bocht van de Ourthe**, tussen steile beboste hellingen. Boven de huizen staat de ruïne van het kasteel op een rotspunt. Het stadje leeft van het toerisme, met hotels, campings, gîtes en tweede verblijven. Vanuit Aartselaar is het ongeveer twee uur rijden.",
      "Buiten het dal horen Samrée, Hives, Beausaint en Ortho bij de gemeente. Die dorpen liggen **op het hoge Ardense plateau**, waar oude boerderijen naast vakantiewoningen staan en de winters kouder zijn dan beneden.",
    ],
    bouw: {
      kop: "Huizen tegen de rotswand en koude woningen op het plateau",
      alineas: [
        "In het stadje staan huizen van donkere breuksteen dicht op elkaar tussen de rivier en de helling. De onderste verdieping ligt vaak **tegen de rotswand of vlak bij het water**. Komt de Ourthe buiten haar oevers, dan lopen de lage delen van het centrum onder. Zo'n woning moet grondig drogen voordat u herstelt.",
        "Op het plateau renoveert men vaak **koude woningen die lang leeg stonden**. In een onverwarmde ruimte onder 15 °C verliest een condensdroger rendement. Met een kachel erbij of een adsorptiedroger blijft de droging ook in de winter lopen.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koude kamer tegen de rotswand.** De adsorptiedroger blijft vocht opnemen bij temperaturen waarbij een condensdroger nog weinig doet." },
      { key: "ttk650", waarom: "**Na hoog water in een woning in het centrum.** Met 110 liter per dag haalt hij het meeste vocht weg voordat het in de muren trekt." },
      { key: "teddh30", waarom: "Voor **een vakantiewoning in Samrée of Hives** die de hele winter leeg stond: eerst opwarmen, dan drogen. Hij werkt op 400 V krachtstroom." },
      { key: "radiaal2250", waarom: "Blaast **over een natte vloer in een huis aan de rivier**, waar de lucht anders blijft hangen. Hij is beschermd tegen stof en spatwater (IP55)." },
    ],
    levering: {
      kop: "Leveren in La Roche: ongeveer twee uur via de N4",
      alinea:
        "Vanuit Aartselaar rijden we via de E411 en de N4 en dan de vallei in, **ongeveer twee uur** in totaal. We bundelen de ritten naar de Ardennen: u kiest een leverdatum en we spreken het uur met u af. In het centrum zijn de straten smal en is parkeren lastig. **Meld dat bij de reservatie**, zodat de technieker er rekening mee houdt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar kost vanuit La Roche een halve dag",
      alinea:
        "Heen en terug is het **ongeveer vier uur rijden**. Dat loont alleen als u als eigenaar van een tweede verblijf toch vanuit Vlaanderen komt. Haal het toestel dan op de heenweg op en vervoer het rechtop.",
    },
    buren: ["rendeux", "manhay", "houffalize", "tenneville"],
    faq: [
      {
        q: "Ik heb een vakantiehuis in La Roche. Kan de droger staan terwijl ik er niet ben?",
        a: "Ja. Een bouwdroger draait dag en nacht zonder toezicht, en met een afvoerslang naar een putje hoeft niemand een reservoir te legen. Zorg wel dat iemand de technieker binnenlaat en dat er een vrij stopcontact is.",
      },
      {
        q: "Waarom droogt mijn huis in het dal zo slecht?",
        a: "Het dal is smal en in de winter komt er weinig zon. Huizen tegen de helling hebben koude muren en weinig luchtstroom. Ramen openzetten helpt dan nauwelijks. Een droger met de ramen dicht haalt het vocht er wel uit.",
      },
      {
        q: "Wat als het water van de Ourthe tot in mijn gelijkvloers kwam?",
        a: "Laat eerst het water en het slib verwijderen en schakel de elektriciteit pas weer in als een elektricien ze gecontroleerd heeft. Daarna komt de technieker met een droger en een ventilator. Vermeld bij de reservatie hoe hoog het water stond.",
      },
      {
        q: "Leveren jullie ook in Ortho en Beausaint op het plateau?",
        a: "Ja, wij leveren in alle dorpen van La Roche-en-Ardenne. Op het plateau is het in de winter kouder. Staat uw woning onverwarmd, huur dan een kachel mee, anders droogt het pleisterwerk nauwelijks.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "manhay",
    title: "Bouwdroger huren Manhay, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Manhay? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Manhay",
    kicker: "Provincie Luxemburg · het hoogland aan de E25",
    rit: { afstand: "circa 170 km", tijd: "bijna twee uur" },
    intro: [
      "Manhay ligt **op het Ardense hoogland** in het noorden van de provincie Luxemburg, tegen de grens met de provincie Luik. De E25 van Luik naar het zuiden loopt door de gemeente. Vanuit Aartselaar zijn we er in bijna twee uur.",
      "Tot de gemeente horen Dochamps, Grandménil, Malempré, Odeigne, Vaux-Chavanne en Harre. Het zijn kleine kernen tussen bossen en weiden, met **boerderijen in breuksteen** en hier en daar een vakantiewoning. Op deze hoogte zijn de winters lang en koud.",
    ],
    bouw: {
      kop: "Hoog, koud en vaak leeg in de winter",
      alineas: [
        "Op het hoogland is het merkbaar kouder dan in Vlaanderen. Een onverwarmde woning blijft er in de winter wekenlang koud, en vers pleisterwerk of een nieuwe chape droogt dan nauwelijks. **Een condensdroger verliest onder 15 °C rendement.** Daarom zetten we hier vaak een kachel bij of kiezen we een adsorptiedroger.",
        "Veel oude hoeves hebben **dikke muren van breuksteen** zonder spouw of vochtkering. Verbouwt u zo'n hoeve tot woning of gîte, dan moeten koude, massieve muren drogen. Dat duurt langer dan in nieuwbouw. Een vochtmeting bij de start toont van waar u vertrekt.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koude hoeve op het hoogland.** De adsorptiedroger blijft drogen bij temperaturen waarbij een condensdroger weinig meer uithaalt." },
      { key: "teddh30", waarom: "Brengt **een onverwarmde ruimte in Dochamps of Odeigne** boven 15 °C, zodat een condensdroger zijn werk kan doen. Hij vraagt een 400 V-aansluiting." },
      { key: "ttk350", waarom: "Voor **een verbouwde woning met verse chape** op het gelijkvloers: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "ttv4500", waarom: "Blaast **de vochtige lucht weg van een dikke breuksteenmuur**, zodat het vocht er gelijkmatiger uit trekt." },
    ],
    levering: {
      kop: "Leveren in Manhay: via Luik en de E25",
      alinea:
        "We rijden via de E313 naar Luik en daar de E25 op, **bijna twee uur** vanuit Aartselaar. De leverdatum kiest u zelf bij het reserveren, het juiste uur spreken we daarna af. Ligt uw woning aan **een bosweg of een onverharde oprit**, meld dat dan, zodat de technieker weet of hij tot aan de deur kan rijden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna vier uur heen en terug",
      alinea:
        "Vanuit Manhay kost een afhaling u **een halve dag**. Rijdt u toch vanuit Vlaanderen naar een tweede verblijf in de Ardennen, dan kunt u het toestel op de heenweg meenemen. Denk dan ook aan een kachel, want zonder warmte droogt het hier traag.",
    },
    buren: ["erezee", "la-roche-en-ardenne", "houffalize"],
    faq: [
      {
        q: "Werkt een bouwdroger wel in de koude Ardense winter?",
        a: "Een condensdroger verliest onder 15 °C duidelijk rendement, en een onverwarmde woning in Manhay zit in de winter vaak onder die grens. Daarom zetten we er een kachel bij, of kiezen we een adsorptiedroger die ook in de kou blijft werken.",
      },
      {
        q: "Hoe lang duurt het drogen van een oude hoeve in breuksteen?",
        a: "Langer dan bij nieuwbouw, want dikke stenen muren geven hun water traag af en het is hier koud. Reken eerder op weken dan op dagen. Een meting bij de start en bij de ophaling toont de vooruitgang en of de afwerking kan beginnen.",
      },
      {
        q: "Is Manhay niet te ver om te leveren?",
        a: "Het is een van onze verre ritten, bijna twee uur enkele reis via Luik en de E25. Daarom bundelen we de levering met andere adressen in de Ardennen en spreken we het moment met u af. De werkwijze blijft dezelfde: plaatsing, meting en ophaling.",
      },
      {
        q: "Kan de droger aan blijven als de woning leeg staat?",
        a: "Ja. Leg de afvoerslang naar een afvoer of een putje, dan loopt het water weg en moet niemand een reservoir legen. Huurt u ook een kachel, controleer dan vooraf of er een 400 V-aansluiting is, want die kachel werkt niet op een gewoon stopcontact.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nassogne",
    title: "Bouwdroger huren Nassogne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Nassogne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Nassogne",
    kicker: "Provincie Luxemburg · waar de Famenne de Ardennen raakt",
    rit: { afstand: "circa 160 km", tijd: "bijna twee uur" },
    intro: [
      "Nassogne ligt **op de overgang van de Famenne naar de Ardennen**. Het noorden, rond Forrières en Ambly, hoort bij de open laagte. Naar het zuiden stijgt het terrein en beginnen de uitgestrekte bossen richting Saint-Hubert. Vanuit Aartselaar rijden we er in bijna twee uur naartoe.",
      "Ook Bande, Grune, Harsin, Lesterny en Masbourg horen bij de gemeente. In die landelijke dorpen staan **hoeves en dorpshuizen in natuursteen**, en in de bosrijke delen ook vakantiewoningen en chalets.",
    ],
    bouw: {
      kop: "Dorpshuizen op de grens van twee bodems",
      alineas: [
        "In het noorden ligt **de dichte schistgrond van de Famenne**, waarin water traag wegzakt. Kelders en kruipruimtes in Forrières en Ambly blijven daardoor lang vochtig. Na een renovatie meet de technieker of het vocht uit de nieuwe vloer komt of uit de grond eronder.",
        "Hogerop staan woningen aan de bosrand, waar weinig zon binnenvalt. **Die muren blijven koel en vochtig**, en een chalet of bijgebouw dat leeg staat, droogt er bijna niet vanzelf. Een condensdroger met een kachel, of een adsorptiedroger, krijgt de droging daar wel op gang.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis in Forrières of Ambly** met nieuwe chape en pleisterwerk: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "revolution", waarom: "**Voor een kruipruimte op schistgrond** of een vloer met isolatie eronder. Hij blaast droge lucht via slangen naar de plek waar het vocht zit." },
      { key: "ttk170", waarom: "Voor **een chalet of kleine vakantiewoning aan de bosrand**: compact, met een verbruik van 0,75 kW, voor ruimtes tot 250 m³." },
      { key: "teddh20", waarom: "Voor **een koele ruimte in de schaduw van het bos**. Eerst boven 15 °C, dan droogt de condensdroger zoals het hoort. Hij vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Nassogne: via de N4 en Marche",
      alinea:
        "Via de E411 en de N4 rijden we tot Marche en buigen daar af naar het zuiden. Dat is **bijna twee uur** vanuit Aartselaar. Na uw reservatie met leverdatum spreken we het tijdstip met u af. De technieker zet de toestellen per ruimte, meet bij de start en legt **de afvoerslang zo dat het water vanzelf wegloopt**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Nassogne: reken op een halve dag",
      alinea:
        "Een rit naar ons afhaalpunt en terug kost **bijna vier uur**. Voor één toestel weegt dat zelden op tegen een levering met plaatsing en meting. Laat ons dus leveren, tenzij u toch richting Antwerpen moet.",
    },
    buren: ["marche-en-famenne", "rochefort", "tellin", "saint-hubert", "tenneville"],
    faq: [
      {
        q: "Mijn chalet aan de bosrand is altijd vochtig. Helpt een droger?",
        a: "Een droger haalt het vocht uit de lucht en uit de muren. In de schaduw van het bos komt het wel snel terug als de woning daarna onverwarmd blijft. Na een renovatie helpt een droger dus, maar voor blijvend comfort zijn verwarming en ventilatie nodig.",
      },
      {
        q: "Leveren jullie in alle dorpen van Nassogne, ook Masbourg en Grune?",
        a: "Ja, wij leveren in alle deelgemeenten. Ligt uw adres aan een bosweg of een smalle dorpsstraat, vermeld dat dan bij de reservatie. Zo weet de technieker langs welke weg hij komt en waar hij kan uitladen.",
      },
      {
        q: "Welke droger kies ik voor een kruipruimte?",
        a: "In een lage kruipruimte past een gewone droger moeilijk. Een adsorptiedroger staat erbuiten en blaast droge lucht via slangen naar binnen. Hij werkt ook bij de lage temperatuur die er meestal heerst. De technieker bekijkt ter plaatse waar de slangen het best komen.",
      },
      {
        q: "Kan ik in het Frans met jullie afspreken?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Ontvangt een Franstalige aannemer of buur de technieker, geef dan bij de reservatie zijn naam en telefoonnummer door, zodat we weten wie er ter plaatse is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rendeux",
    title: "Bouwdroger huren Rendeux, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Rendeux? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Rendeux",
    kicker: "Provincie Luxemburg · het smalle Ourthedal",
    rit: { afstand: "circa 165 km", tijd: "bijna twee uur" },
    intro: [
      "Rendeux ligt **aan de Ourthe tussen La Roche-en-Ardenne en Hotton**, waar de rivier door een smal, bebost dal kronkelt. De dorpen liggen onderaan steile hellingen, vaak aan één enkele weg langs het water. Vanuit Aartselaar is het bijna twee uur rijden.",
      "Marcourt, Beffe en Hodister horen ook bij de gemeente. U vindt er **campings, vakantiehuizen en tweede verblijven**, naast oudere woningen van families die er al generaties wonen.",
    ],
    bouw: {
      kop: "Huizen tussen de rivier en de helling",
      alineas: [
        "In een smal dal komt het water van twee kanten: **van de rivier bij hoog water** en van de helling na een natte periode. Woningen langs de Ourthe hebben daardoor soms een nat gelijkvloers of een vochtige achtermuur. De technieker meet bij de plaatsing welke muur het natst is en zet de toestellen daar.",
        "Een vakantiehuis dat maanden dicht staat, krijgt in zo'n dal weinig zon en verse lucht. Knapt u het op tussen twee seizoenen, dan zet u nieuw pleisterwerk tegen **koude muren**, en dat blijft weken nat. Met een kachel erbij en de ramen dicht gaat het drogen merkbaar sneller.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na hoog water in een woning langs de Ourthe.** Met 110 liter per dag haalt hij het vocht uit muren en vloer voordat u herstelt." },
      { key: "radiaal2250", waarom: "Voor **een natte tegelvloer in Marcourt of Rendeux**. Hij stuurt 2 250 m³ lucht per uur gericht over de vloer en in de hoeken." },
      { key: "ttk170", waarom: "**Voor een klein vakantiehuis of een studio.** Compact genoeg om de trap op te dragen, voor ruimtes tot 250 m³." },
      { key: "teddh20", waarom: "Brengt een vakantiehuis dat **de hele winter dicht stond** weer op temperatuur. Deze kachel van 20 kW vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Rendeux: langs Marche het dal in",
      alinea:
        "We rijden via de E411 en de N4 tot Marche en dan naar de Ourthe. Reken op **bijna twee uur** rijden. U reserveert met een leverdatum naar keuze, en de levering zelf gebeurt op afspraak. Ligt uw woning aan een smalle weg langs het water of aan een steile oprit, **meld dat dan vooraf**.",
    },
    afhalen: {
      kop: "Zelf afhalen: een rit van een halve dag",
      alinea:
        "Vanuit Rendeux bent u heen en terug **bijna vier uur onderweg**. Woont u in Vlaanderen en rijdt u toch naar uw vakantiehuis, dan kunt u het toestel onderweg in Aartselaar ophalen. Vervoer het rechtop en laat het na aankomst even rusten voordat u het aanzet.",
    },
    buren: ["hotton", "la-roche-en-ardenne", "marche-en-famenne"],
    faq: [
      {
        q: "Waarom is mijn achtermuur nat terwijl de Ourthe niet buiten haar oevers kwam?",
        a: "In een smal dal loopt regenwater van de helling naar beneden en drukt het tegen de muur aan de bergkant. Dat vocht komt na elke natte periode terug. Een droger helpt na een renovatie, maar tegen water van de helling zijn drainage of een vochtkering de blijvende oplossing.",
      },
      {
        q: "Hoe pak ik een vakantiehuis in Rendeux aan dat jaren leeg stond?",
        a: "Warm de woning eerst op, want koude muren houden veel vocht vast. Daarna kan de droging beginnen. De technieker meet bij de start, plaatst een droger en zo nodig een kachel, en meet opnieuw bij de ophaling.",
      },
      {
        q: "Leveren jullie ook in Hodister en Chéoux?",
        a: "Ja, wij leveren in de hele gemeente Rendeux. Sommige dorpen liggen hoger en zijn alleen via smalle wegen bereikbaar. Meld bij de reservatie of er bij uw woning een plek is waar de bestelwagen kan keren.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een gelijkvloers na hoog water?",
        a: "Voor een gelijkvloers van gemiddelde grootte volstaan meestal een grote droger en een ventilator. Stond het water hoog of zijn er meerdere kamers nat, dan komt er een tweede droger bij. Vermeld bij de reservatie de oppervlakte en hoe hoog het water stond.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tenneville",
    title: "Bouwdroger huren Tenneville, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tenneville? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tenneville",
    kicker: "Provincie Luxemburg · het plateau aan de N4",
    rit: { afstand: "circa 175 km", tijd: "ongeveer twee uur" },
    intro: [
      "Tenneville ligt **op het Ardense plateau aan de N4**, de weg van Marche-en-Famenne naar Bastenaken. Wie van Namen naar het zuiden van de provincie Luxemburg rijdt, komt door Champlon. Vanuit Aartselaar zijn we er in ongeveer twee uur.",
      "De gemeente is **dun bevolkt en sterk bebost**. Naast Tenneville horen Champlon en Erneuville erbij, met oude boerderijen, nieuwe woningen langs de N4 en vakantiewoningen tussen de bossen.",
    ],
    bouw: {
      kop: "Hoog plateau, lange winters en koude muren",
      alineas: [
        "Op het plateau is het **kouder dan in de dalen**, en de winter duurt er langer. Een onverwarmde woning in aanbouw of renovatie haalt dan zelden de temperatuur waarbij een condensdroger goed werkt. Een kachel erbij of een adsorptiedroger houdt de droging op gang.",
        "Bij nieuwbouw langs de N4 gaat het meestal om **chape en pleisterwerk** die droog moeten zijn voor de afwerking. Bij een oude boerderij draait het om dikke stenen muren die hun vocht traag afgeven. In beide gevallen toont de meting bij de start hoeveel werk er is.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor nieuwbouw langs de N4 in Champlon of Tenneville.** Hij haalt tot 70 liter per dag uit chape en pleister op het gelijkvloers." },
      { key: "teddh30", waarom: "Brengt **een onverwarmde werf op het plateau** boven 15 °C, zodat de condensdroger rendeert. Deze kachel van 30 kW werkt op 400 V krachtstroom." },
      { key: "revolution", waarom: "**Voor een oude boerderij met koude muren.** De adsorptiedroger blijft werken waar het voor een condensdroger te koud is." },
      { key: "ttv4500", waarom: "Verdeelt **de droge lucht door een lange boerderijwoning** waar de kamers achter elkaar liggen. Hij verbruikt maar 0,2 kW." },
    ],
    levering: {
      kop: "Leveren in Tenneville: rechtdoor over de N4",
      alinea:
        "We rijden via de E411 tot Namen en dan over de N4 voorbij Marche het plateau op. Reken op **ongeveer twee uur** vanuit Aartselaar. De dag kiest u zelf bij de reservatie, het uur volgt in onderling overleg. De technieker plaatst de toestellen, stelt de kachel in en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Tenneville is vier uur rijden",
      alinea:
        "Heen en terug naar Aartselaar is vanuit Tenneville **ongeveer vier uur rijden**. Dat is zelden de moeite. Bij een levering krijgt u bovendien de plaatsing en de vochtmeting erbij.",
    },
    buren: ["la-roche-en-ardenne", "sainte-ode", "nassogne", "saint-hubert"],
    faq: [
      {
        q: "Waarom droogt mijn werf in Tenneville trager dan in Vlaanderen?",
        a: "Het plateau ligt hoog en het is er kouder, vooral van november tot maart. Onder 15 °C neemt een condensdroger merkbaar minder water op. Met een kachel of een adsorptiedroger erbij krijgt u dat rendement terug.",
      },
      {
        q: "Is een levering in Tenneville mogelijk, zo ver van Antwerpen?",
        a: "Ja. Het is een van onze verste ritten, ongeveer twee uur enkele reis. We bundelen de leveringen in de streek en spreken het moment met u af. De technieker plaatst de toestellen, meet het vocht en haalt alles later weer op.",
      },
      {
        q: "Leveren jullie ook in Champlon en Erneuville?",
        a: "Ja, wij leveren in alle dorpen van de gemeente Tenneville. Ligt uw woning wat van de N4 af aan een bosweg, vermeld dat bij de reservatie. Dan weet de technieker hoe hij er komt.",
      },
      {
        q: "Welke stroomaansluiting heb ik nodig voor een droger en een kachel?",
        a: "Een condensdroger werkt op een gewoon stopcontact van 230 V. De elektrische bouwkachel vraagt een 400 V-aansluiting (krachtstroom). Kijk dus vooraf of uw werf of woning die heeft, of vraag het na bij uw elektricien voordat u reserveert.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "erezee",
    title: "Bouwdroger huren Érezée, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Érezée? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Érezée",
    kicker: "Provincie Luxemburg · het dal van de Aisne",
    rit: { afstand: "circa 165 km", tijd: "bijna twee uur" },
    intro: [
      "Érezée ligt **in het dal van de Aisne**, een zijrivier van de Ourthe, tussen Hotton en het hoogland van Manhay. De gemeente is bekend om de toeristische tram die langs de rivier rijdt. Vanuit Aartselaar is het bijna twee uur rijden.",
      "Ook Soy, Mormont en Amonines horen bij de gemeente. De streek is heuvelachtig en bebost, met **dorpen van grijze breuksteen**, campings en vakantiewoningen. Steeds meer mensen komen er vast wonen.",
    ],
    bouw: {
      kop: "Smalle beekdalen en huizen van breuksteen",
      alineas: [
        "In de dalen van de Aisne en haar zijbeken staan woningen **dicht bij het water en in de schaduw van de hellingen**. Na een natte periode of bij hoog water kan een kelder of gelijkvloers nat worden. Een koud huis zonder zon geeft dat vocht maar traag af. De technieker meet bij de plaatsing waar het vocht precies zit.",
        "Veel oude woningen zijn gebouwd **in breuksteen zonder spouw**. Bij een verbouwing komt er nieuw pleisterwerk tegen een muur die zelf nog vochtig is. Droog daarom eerst de muur en werk pas daarna af. Met een droger, een ventilator en een meting bij de ophaling weet u wanneer de schilder kan komen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis in Érezée of Soy** dat u volledig opknapt: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "ttv4500", waarom: "Blaast 4 500 m³ lucht per uur **langs een breuksteenmuur zonder spouw**, zodat de droger het vocht sneller opneemt." },
      { key: "radiaal2250", waarom: "**Voor een natte keldervloer in het dal van de Aisne.** Hij blaast gericht over de vloer en in de hoeken, waar het water het langst blijft." },
      { key: "teddh20", waarom: "Warmt **een schaduwrijke woning tegen de helling** eerst op, zodat de droger daarna rendeert. Deze kachel vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Érezée: via de Famenne naar de Aisne",
      alinea:
        "Langs de E411, de N4 en Hotton komen we in het dal van de Aisne, **bijna twee uur** vanuit Aartselaar. U kiest de leverdatum, en het precieze uur spreken we vooraf met u af. Liggen de kamers die moeten drogen op verschillende verdiepingen, **meld dat dan**, zodat de technieker genoeg toestellen meebrengt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Érezée: bijna vier uur heen en terug",
      alinea:
        "Een afhaling in Aartselaar kost u vanuit Érezée **een halve dag**. Voor één toestel loont dat zelden. Bij een levering brengt de technieker meteen de combinatie van droger, ventilator en kachel mee die bij uw woning past.",
    },
    buren: ["durbuy", "hotton", "manhay"],
    faq: [
      {
        q: "Mijn kelder in het dal van de Aisne liep onder. Wat eerst?",
        a: "Haal eerst het water en het slib weg en laat de elektriciteit nakijken. Daarna kan de droger het vocht uit vloer en muren halen. Vermeld bij de reservatie hoe hoog het water stond, dan brengt de technieker ook een ventilator mee.",
      },
      {
        q: "Kan ik nieuw pleisterwerk aanbrengen op een oude breuksteenmuur?",
        a: "Ja, maar laat de muur eerst zo droog mogelijk worden, anders blijft het vocht achter de nieuwe laag zitten. Een droger met een ventilator tegen de muur versnelt dat. Een meting vooraf en achteraf toont wanneer u kunt pleisteren.",
      },
      {
        q: "Leveren jullie ook in Amonines en Mormont?",
        a: "Ja, wij leveren in alle dorpen van Érezée, ook in de hoger gelegen kernen. Meld bij de reservatie of uw woning aan een smalle of steile weg ligt, zodat de technieker weet waar hij kan stoppen.",
      },
      {
        q: "Hoeveel weken moet ik rekenen voor een gerenoveerd huis in Érezée?",
        a: "Nieuw pleisterwerk in een verwarmde woning heeft vaak twee tot drie weken nodig. Een koude woning met dikke breuksteenmuren vraagt meestal langer. De meting bij de start en bij de ophaling geeft u cijfers, zodat u niet op gevoel hoeft te beslissen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bastenaken",
    title: "Bouwdroger huren Bastenaken, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bastenaken? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bastenaken",
    kicker: "Provincie Luxemburg · stad op het Ardense plateau",
    rit: { afstand: "circa 210 km", tijd: "ruim twee uur" },
    intro: [
      "Bastenaken, in het Frans **Bastogne**, ligt op het Ardense hoogplateau, zo'n 500 meter boven de zeespiegel. De stad is wereldwijd bekend door **de Slag om de Ardennen** in de winter van 1944. Aan de rand staan het Mardasson-monument en het Bastogne War Museum. Vanuit ons magazijn in Aartselaar rijden we er ruim twee uur over.",
      "Sinds 2025 hoort ook **Bertogne** bij de gemeente, met dorpen als Longchamps, Flamierge en Givry. In het centrum staan rijwoningen en handelszaken. Daarrond liggen hoeves, verkavelingen en nieuwbouw op open, winderige grond.",
    ],
    bouw: {
      kop: "Bouwen waar de winter vroeg begint",
      alineas: [
        "Op deze hoogte **vriest het vaker en langer** dan in het binnenland, en sneeuw in maart komt voor. Koude lucht neemt weinig vocht op, en een condensdroger heeft boven 15 °C nodig om goed te werken. Een ruwbouw die de winter in gaat, droogt daarom nauwelijks zonder bijverwarming. Giet u hier in het najaar een chape, plan dan **een kachel naast de droger**.",
        "Oudere huizen in het centrum en in de dorpen zijn gebouwd in **natuursteen**, met dikke muren die water lang vasthouden. Bij een renovatie met nieuwe pleister of een nieuwe vloer meet de technieker eerst hoe nat de muur zelf is. Zo weet u welk vocht van de werken komt en welk vocht de muur al jaren meedraagt.",
      ],
    },
    toestellen: [
      { key: "teddh30", waarom: "**Voor een ruwbouw die in de winter op het plateau staat.** De kachel van 30 kW brengt een koude casco op een temperatuur waarbij drogen mogelijk wordt. Ze werkt op 400 V: vraag na of er krachtstroom op de werf is." },
      { key: "ttk650", waarom: "Voor een nieuwe woning met chape over het hele gelijkvloers: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "revolution", waarom: "Voor **een stenen kelder of een onverwarmde hoeve in Bertogne**. Een adsorptiedroger blijft ook in een koude ruimte vocht opnemen." },
      { key: "ttk350", waarom: "Voor een woning in het centrum die verdieping per verdieping gerenoveerd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Levering in Bastenaken op afspraak",
      alinea:
        "Vanuit Aartselaar is het **ruim twee uur rijden**. In Wallonië leveren we op afspraak: u kiest bij de reservatie een **leverdatum** en we bevestigen vooraf het uur. De technieker plaatst de toestellen per droogzone, legt de afvoer en noteert de vochtwaarden van muur en vloer. Zo gebeurt de ophaling op basis van een meting.",
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bastenaken",
      alinea:
        "Heen en terug naar ons magazijn bent u **ruim vier uur** onderweg, en bij het terugbrengen nog eens. Afhalen loont dus vooral als u toch in de buurt van Antwerpen moet zijn. Hebt u ook een kachel nodig, kies dan voor levering: die werkt op 400 V en de technieker controleert de aansluiting ter plaatse.",
    },
    buren: ["houffalize", "gouvy", "vaux-sur-sure", "sainte-ode"],
    faq: [
      {
        q: "Werkt een bouwdroger in een onverwarmde ruwbouw in Bastenaken in de winter?",
        a: "In een ijskoude ruimte haalt alleen een adsorptiedroger nog een behoorlijk rendement. Een condensdroger heeft warmte nodig. In de koude maanden zetten we er daarom een kachel bij, of warmt u de ruimte eerst op voordat de droger start.",
      },
      {
        q: "Leveren jullie ook in Bertogne, nu dat bij Bastenaken hoort?",
        a: "Ja. Sinds de fusie van 2025 horen Bertogne, Longchamps, Flamierge en de andere dorpen bij Bastenaken, en we leveren er op dezelfde manier. Vermeld bij de reservatie het volledige adres met de naam van het dorp, dan plannen we de route juist.",
      },
      {
        q: "Hebben we krachtstroom nodig voor de kachel?",
        a: "Voor de kachel van 30 kW wel, want die werkt op 400 V. Op veel werven staat een werfkast met zo'n aansluiting. Is er alleen een gewoon stopcontact, meld dat dan vooraf. Dan stellen we een opstelling samen die daarop werkt.",
      },
      {
        q: "Mijn huis is in natuursteen gebouwd. Hoe lang moet een nieuwe pleisterlaag drogen?",
        a: "Langer dan op een bakstenen muur, omdat de dikke stenen muur zelf vocht vasthoudt en dat traag afgeeft. Reken eerder op weken dan op dagen. De meting bij de start en bij de ophaling toont of het de pleister is die droogt, of de muur erachter.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Laat bij de reservatie ook weten wie de toestellen tijdens de huur opvolgt als u zelf niet op de werf bent, bijvoorbeeld uw aannemer of een buur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fauvillers",
    title: "Bouwdroger huren Fauvillers, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fauvillers? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fauvillers",
    kicker: "Provincie Luxemburg · de Sûre bij de grens",
    rit: { afstand: "circa 240 km", tijd: "ongeveer tweeënhalf uur" },
    intro: [
      "Fauvillers is een landelijke, dunbevolkte gemeente in **de Belgische provincie Luxemburg**, niet ver van de grens met het Groothertogdom. De Sûre slingert hier door een bebost dal, en de gemeente maakt deel uit van **het natuurpark Haute-Sûre Forêt d'Anlier**. Vanuit Aartselaar bent u er ongeveer tweeënhalf uur naartoe onderweg.",
      "Naast Fauvillers zelf horen dorpen als **Hollange, Tintange en Bodange** bij de gemeente. U vindt er hoeves, schuren en dorpswoningen in steen, en tussen de bossen vakantiehuizen die een groot deel van het jaar leeg staan.",
    ],
    bouw: {
      kop: "Oude hoeves, lege vakantiehuizen en een koel dal",
      alineas: [
        "Veel werven hier draaien om **een hoeve of schuur die tot woning wordt verbouwd**. Er komt een nieuwe vloerplaat, een chape en veel pleisterwerk in een groot volume, achter stenen muren die zelf vocht vasthouden. Een groot toestel per open ruimte en een ventilator laag over de vloer vormen daar de gebruikelijke opstelling.",
        "Een woning die maanden ongebruikt staat, warmt in de winter niet op en krijgt muffe lucht en vochtvlekken. Renoveert u zo'n tweede verblijf, breng de ruimte dan eerst op temperatuur, want onder 15 °C verliest een condensdroger veel van zijn rendement. In het dal van de Sûre blijft de lucht bovendien langer vochtig dan op het plateau.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur die tot woning verbouwd wordt.** Met 110 liter per dag en een bereik tot ongeveer 600 m³ kan dit toestel een groot volume met nieuwe chape aan." },
      { key: "radiaal2250", waarom: "Blaast gericht over de verse vloerplaat van een verbouwde stal, waar het meeste water zit en de lucht het traagst ververst." },
      { key: "revolution", waarom: "Voor **een vakantiehuis dat koud en leeg heeft gestaan**. De adsorptiedroger neemt ook bij lage temperaturen vocht op." },
      { key: "teddh20", waarom: "Warmt een onverwarmde stenen woning op voordat de condensdroger start. Deze kachel van 20 kW werkt op 400 V." },
    ],
    levering: {
      kop: "Levering in Fauvillers op afspraak",
      alinea:
        "Fauvillers ligt **ongeveer tweeënhalf uur** van ons magazijn. In Wallonië leveren we op afspraak: u kiest een **leverdatum** bij de reservatie, en we spreken het uur vooraf met u af. De technieker zet de toestellen, meet muur en vloer en legt uit hoe de afvoer werkt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vijf uur heen en terug",
      alinea:
        "Vanuit Fauvillers kost een rit naar ons magazijn en terug **ongeveer vijf uur**. Woont u in Vlaanderen en knapt u een tweede verblijf in de streek op, dan kan afhalen wel lonen: u neemt het toestel mee op weg naar het huis. Vervoer een droger altijd rechtop.",
    },
    buren: ["vaux-sur-sure", "leglise", "martelange"],
    faq: [
      {
        q: "Ik woon in Vlaanderen en heb een tweede verblijf in Fauvillers. Moet ik aanwezig zijn bij de levering?",
        a: "Iemand moet de technieker binnenlaten en tonen waar de toestellen mogen staan. Dat kan een buur of de aannemer zijn. Spreek dat af bij de reservatie, dan weet de technieker wie hij ter plaatse treft en met wie hij de opvolging bespreekt.",
      },
      {
        q: "Bedoelen jullie de provincie Luxemburg in België of het Groothertogdom?",
        a: "Deze pagina gaat over Fauvillers in de Belgische provincie Luxemburg. Ligt uw werf over de grens in het Groothertogdom, neem dan eerst contact met ons op, dan bekijken we samen of en hoe we kunnen leveren.",
      },
      {
        q: "Hoeveel toestellen vraagt een schuur die tot woning wordt omgebouwd?",
        a: "Dat hangt af van het volume, de dikte van de chape en de hoeveelheid pleisterwerk. Reken op een groot toestel per open ruimte en een ventilator boven de nieuwe vloer. Geef bij de reservatie de oppervlakte en de hoogte door, dan rekenen we het vooraf uit.",
      },
      {
        q: "Waarom ruikt een vakantiehuis muf als het de hele winter leeg stond?",
        a: "Koude, stilstaande lucht raakt haar vocht niet kwijt. Dat vocht slaat neer op muren en meubels, en daar beginnen schimmels. Een paar weken drogen met de ramen dicht haalt het weg. Zonder verwarming of ventilatie in de wintermaanden komt het wel terug.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gouvy",
    title: "Bouwdroger huren Gouvy, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gouvy? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gouvy",
    kicker: "Provincie Luxemburg · de oostrand van de Ardennen",
    rit: { afstand: "circa 210 km", tijd: "ruim twee uur" },
    intro: [
      "Gouvy ligt **in het noordoosten van de Belgische provincie Luxemburg**, tegen de grens met het Groothertogdom. Het is een uitgestrekte, landelijke gemeente op de Ardense hoogvlakte, met bossen, weiden en verspreide dorpen als **Beho, Bovigny, Cherain en Limerlé**. Vanuit Aartselaar rijdt u er ruim twee uur over.",
      "In de gemeente ontspringt **de Oostelijke Ourthe**, die verder naar Houffalize stroomt. Gouvy heeft een station op de spoorlijn van Luik naar Luxemburg. De winters zijn lang, de wind waait vrij over het open veld en in januari liggen de wegen er soms wit bij.",
    ],
    bouw: {
      kop: "Hoeves op de hoogte en werven die de winter in gaan",
      alineas: [
        "U bouwt hier vooral **landelijk**: hoeves en dorpshuizen in natuursteen, vaak uitgebreid met een nieuwe vleugel, en recentere woningen aan de rand van de dorpen. Bij een verbouwing komt de nieuwe chape vaak op een oude vloer zonder isolatie of vochtscherm. Die ondergrond blijft koud, en de chape droogt daardoor trager dan de fabrikant opgeeft.",
        "Is een werf in oktober nog niet dicht, dan droogt ze in de winter niet vanzelf. Nachtvorst en dagen die nauwelijks boven nul komen, houden een open bouw koud. Daarom ziet u in Gouvy vaker dan in het binnenland **een kachel én een droger** op dezelfde werf: de kachel brengt de ruimte op temperatuur, de droger haalt daarna het vocht weg.",
      ],
    },
    toestellen: [
      { key: "teddh30", waarom: "**Voor een werf die in de winter op de hoogvlakte dicht gaat.** De kachel van 30 kW op 400 V warmt een koude casco op, zodat de droger daarna rendement haalt." },
      { key: "ttk350", waarom: "Voor een dorpshuis in Beho of Cherain dat per verdieping gerenoveerd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een stenen hoeve die nooit goed warm wordt**. Een adsorptiedroger blijft werken waar een condensdroger in de kou zijn rendement verliest." },
      { key: "ttv4500", waarom: "Voert de vochtige luchtlaag langs een koude stenen gevel af, zodat de droger het vocht sneller uit de ruimte haalt." },
    ],
    levering: {
      kop: "Levering in Gouvy via Luik en de E25",
      alinea:
        "Naar Gouvy rijden we **via Luik en de E25**, ruim twee uur vanuit Aartselaar. De levering gebeurt op afspraak: u kiest bij de reservatie een **leverdatum**, en we stemmen het uur vooraf met u af. De technieker brengt de toestellen tot in de juiste ruimte, controleert de aansluiting en meet het vocht voordat hij vertrekt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Gouvy kost twee halve dagen",
      alinea:
        "Een toestel ophalen in Aartselaar betekent **ruim vier uur rijden heen en terug**, en bij het terugbrengen nog eens zoveel. Dat loont zelden. Met levering hoeft u een zwaar toestel ook niet zelf in en uit de wagen te tillen.",
    },
    buren: ["vielsalm", "houffalize", "bastenaken"],
    faq: [
      {
        q: "Rijden jullie in de winter ook naar Gouvy als er sneeuw ligt?",
        a: "Ja, maar bij sneeuw of ijzel kan een levering verschuiven, vooral op de kleinere wegen naar de dorpen. In dat geval bellen we u vooraf om een nieuwe leverdatum af te spreken, zodat u niet tevergeefs op de werf wacht.",
      },
      {
        q: "Leveren jullie ook in het Groothertogdom, net over de grens bij Gouvy?",
        a: "Deze pagina gaat over Gouvy en zijn dorpen in de Belgische provincie Luxemburg. Hebt u een werf in Troisvierges of elders in het Groothertogdom, neem dan contact op, dan bekijken we wat mogelijk is.",
      },
      {
        q: "Waarom droogt mijn nieuwe chape in een oude hoeve zo traag?",
        a: "De chape ligt op een koude, vaak niet geïsoleerde ondergrond die water vasthoudt en de vloer afkoelt. Een kachel samen met een droger houdt de temperatuur hoog genoeg. De technieker meet bij de ophaling hoeveel vocht er nog in de vloer zit.",
      },
      {
        q: "Hoe lang duurt de rit tussen Aartselaar en Gouvy?",
        a: "Reken op ruim twee uur via Luik en de E25, en iets langer bij file rond Luik. Daarom leveren we in Gouvy op afspraak en spreken we het uur van de levering vooraf met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "houffalize",
    title: "Bouwdroger huren Houffalize, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Houffalize? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Houffalize",
    kicker: "Provincie Luxemburg · het stadje in het Ourthedal",
    rit: { afstand: "circa 195 km", tijd: "ongeveer twee uur" },
    intro: [
      "Houffalize ligt in het dal van de Ourthe, omringd door de Ardense hoogvlakte. Het stadje werd **in de Slag om de Ardennen zwaar getroffen** en daarna heropgebouwd, waardoor het centrum veel naoorlogse woningen telt. Rond het dal liggen dorpen als **Nadrin, Mabompré, Tavigny en Wibrin**. Vanuit Aartselaar rijden we er ongeveer twee uur over.",
      "In Achouffe staat de brouwerij met **de kabouter op het etiket**, en de streek leeft voor een groot deel van het toerisme. Langs de rivier liggen vakantiewoningen, gîtes en kampeerterreinen. Bij Nadrin kijkt u vanaf een uitkijkpunt uit over **de meanders van de Ourthe**.",
    ],
    bouw: {
      kop: "Een dal dat vocht vasthoudt, en een hoogte die koud blijft",
      alineas: [
        "In het centrum staan de huizen **dicht bij de Ourthe** en tegen de flank van het dal. De bodem is er nat, en in de winter komt de zon maar kort boven de heuvel uit. Een kelder of een gelijkvloers aan de bergkant blijft daardoor vochtig. Bij een renovatie wilt u weten welk vocht van de werken komt en welk van buiten. Dat **meet de technieker** bij de plaatsing.",
        "**Gîtes en vakantiewoningen** worden tussen twee seizoenen opgeknapt, en de eerste gasten bepalen de deadline. Een nieuwe badkamer of verse pleister moet droog zijn voordat de schilder en de inrichting volgen. Meerdere kleinere toestellen, één per kamer, werken daar vaak beter dan één groot toestel in de hal.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een gîte die tussen twee seizoenen opgeknapt wordt.** Een compact toestel per kamer, dat tot 50 liter per dag uit de lucht haalt." },
      { key: "revolution", waarom: "Voor **een kelder in het centrum, vlak bij de Ourthe**. Zo'n kelder blijft het hele jaar koel, en een adsorptiedroger neemt er toch vocht op." },
      { key: "ttk350", waarom: "Voor een naoorlogse woning in het stadje die volledig gerenoveerd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "Brengt een onverwarmd huis aan de schaduwkant van het dal eerst boven 15 °C, zodat de droger zijn werk kan doen. Werkt op 400 V." },
    ],
    levering: {
      kop: "Levering in Houffalize, vlak bij de E25",
      alinea:
        "Houffalize ligt **vlak bij de E25**, ongeveer twee uur rijden via Luik. We leveren op afspraak: u kiest een **leverdatum** bij de reservatie, en we bevestigen het uur vooraf. Ligt de woning aan een steile helling of een smal weggetje in het dal, meld dat dan. Zo weet de technieker waar hij kan laden en lossen.",
    },
    afhalen: {
      kop: "Afhalen kost u een halve dag per rit",
      alinea:
        "Ons magazijn in Aartselaar ligt **ongeveer twee uur** van Houffalize, dus heen en terug bent u zo'n vier uur onderweg. Pendelt u als beheerder van een vakantiewoning toch tussen Antwerpen en de Ardennen, dan kunt u een los toestel meenemen. Voor meerdere gîtes tegelijk is levering eenvoudiger: de technieker zet per kamer het juiste toestel.",
    },
    buren: ["bastenaken", "gouvy", "vielsalm", "la-roche-en-ardenne"],
    faq: [
      {
        q: "Mijn gîte in Houffalize moet droog zijn voor de eerste gasten. Hoe plan ik dat?",
        a: "Reken terug vanaf de aankomstdatum. Nieuwe pleister in een verwarmde kamer is na een tot twee weken meestal klaar voor de schilder, een chape heeft meer tijd nodig. Reserveer zo vroeg mogelijk en vermeld de datum, dan stemmen we het aantal toestellen daarop af.",
      },
      {
        q: "Is mijn kelder in het centrum vochtig door de Ourthe?",
        a: "Dat kan. Huizen dicht bij de rivier liggen laag, met grondwater dicht onder de kelder. Een droger houdt de ruimte bruikbaar, maar vocht van buitenaf komt terug zodra het toestel weg is. De meting bij de plaatsing toont hoe diep het vocht in de muur zit.",
      },
      {
        q: "Komen jullie ook tot in Nadrin of Wibrin?",
        a: "Ja, we leveren in alle dorpen van de gemeente. De wegen naar de hoger gelegen dorpen zijn smal en bochtig. Geef daarom het exacte adres door en laat weten of een bestelwagen tot aan de deur kan rijden.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor meerdere vakantiewoningen tegelijk?",
        a: "Meestal een compact toestel per kamer waar nat werk gebeurd is, en eventueel een ventilator in de grootste ruimte. Geef bij de reservatie per woning de oppervlakte en het soort werk door. Dan rekenen we het totaal uit en brengt de technieker alles in één rit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sainte-ode",
    title: "Bouwdroger huren Sainte-Ode, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sainte-Ode? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sainte-Ode",
    kicker: "Provincie Luxemburg · dorpen langs de Westelijke Ourthe",
    rit: { afstand: "circa 200 km", tijd: "ongeveer twee uur" },
    intro: [
      "Sainte-Ode is een landelijke gemeente tussen Bastenaken en Saint-Hubert, op het Ardense plateau. Ze telt dorpen als **Amberloup, Lavacherie en Tillet**, en **de Westelijke Ourthe** stroomt er als smalle rivier door een groen dal. Onze bestelwagen is er vanuit Aartselaar in ongeveer twee uur.",
      "Een echte stadskern is er niet. Hoeves, dorpswoningen en verkavelingen liggen langs de wegen, tussen weiden en uitgestrekte bossen. De winters zijn streng, en in een slecht verwarmd huis ziet u dat het eerst aan **de muren aan de noordkant**.",
    ],
    bouw: {
      kop: "Dorpshuizen in steen en nieuwbouw op het plateau",
      alineas: [
        "De oudere woningen zijn gebouwd in **natuursteen**, met dikke muren en kleine ramen. Bij een renovatie komen er isolatie, nieuwe pleister en vaak een nieuwe vloer. Een muur die jaren vocht vasthield, geeft dat traag af. Schildert u te vroeg, dan kan de verf **na enkele maanden bladderen**.",
        "**Nieuwbouw in de dorpen** volgt de seizoenen: de ruwbouw gaat in de zomer omhoog, de chape komt in het najaar. Dan daalt de temperatuur op het plateau snel, en zonder bijverwarming verliest een condensdroger veel van zijn rendement. Warm de ruimte eerst op met een kachel, dan blijft de planning haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwbouwwoning met chape over het hele gelijkvloers.** Haalt tot 110 liter per dag uit de lucht in ruimtes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Voor een casco op het plateau in het najaar. De kachel warmt de koude ruimte op, zodat de chape blijft drogen. Ze vraagt krachtstroom op 400 V." },
      { key: "ttk350", waarom: "Voor **een stenen dorpshuis in Amberloup of Tillet** dat per verdieping gerenoveerd wordt: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht langs een koude noordmuur of over een verse vloer, de plekken waar het vocht het langst blijft hangen." },
    ],
    levering: {
      kop: "Levering in Sainte-Ode op afspraak",
      alinea:
        "Naar Sainte-Ode rijden we **ongeveer twee uur**. Bij de reservatie kiest u een **leverdatum**, en omdat we in Wallonië op afspraak leveren, bellen we vooraf om het uur vast te leggen. De technieker zet de toestellen, legt de afvoerslang en noteert de beginwaarden. Zo kan de ophaling op basis van een meting gebeuren.",
    },
    afhalen: {
      kop: "Zelf afhalen: vier uur rijden voor één toestel",
      alinea:
        "Aartselaar ligt te ver om even langs te gaan: heen en terug bent u **ongeveer vier uur** onderweg. Hebt u een kachel of een groot toestel nodig, kies dan voor levering. De technieker sluit alles ter plaatse correct aan.",
    },
    buren: ["bastenaken", "vaux-sur-sure", "tenneville"],
    faq: [
      {
        q: "Waarom bladdert de verf op mijn gerenoveerde stenen muur in Sainte-Ode?",
        a: "Vaak was de muur nog niet droog toen er geschilderd werd. Een dikke natuurstenen muur geeft zijn vocht traag af, en dat vocht duwt de verflaag eraf. Laat daarom meten voordat u schildert. De technieker doet dat bij de ophaling van de droger.",
      },
      {
        q: "Kan ik een bouwdroger plaatsen in een nieuwbouw zonder ramen?",
        a: "Beter niet. Een droger werkt in een gesloten ruimte, anders droogt hij de buitenlucht. Zolang ramen en deuren ontbreken, kunt u de openingen tijdelijk afdichten met folie. Daarna kan het toestel zijn werk doen.",
      },
      {
        q: "Leveren jullie in alle dorpen van Sainte-Ode?",
        a: "Ja, in Amberloup, Lavacherie, Tillet en de gehuchten daartussen. Geef het exacte adres en de bereikbaarheid door, vooral bij een werf aan een landweg. Dan weet de technieker waar hij de bestelwagen kan parkeren.",
      },
      {
        q: "Wanneer heb ik naast de droger ook een kachel nodig?",
        a: "Zodra de ruimte onder 15 °C blijft. In een onverwarmde werf op het plateau is dat vanaf het najaar bijna altijd zo. De kachel brengt de temperatuur omhoog, de droger haalt het vocht eruit. Samen gaat dat veel sneller dan elk afzonderlijk.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vaux-sur-sure",
    title: "Bouwdroger huren Vaux-sur-Sûre, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vaux-sur-Sûre? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vaux-sur-Sûre",
    kicker: "Provincie Luxemburg · bij de bron van de Sûre",
    rit: { afstand: "circa 225 km", tijd: "ruim twee uur" },
    intro: [
      "Vaux-sur-Sûre ligt **ten zuiden van Bastenaken**, op het open Ardense plateau langs de N4 naar Aarlen. In de gemeente ontspringt **de Sûre**, de rivier die verderop door Fauvillers naar het Groothertogdom stroomt. Ons magazijn in Aartselaar ligt er ruim twee uur rijden vandaan.",
      "De gemeente is uitgestrekt, met dorpen als **Sibret, Hompré, Juseret, Morhet en Nives**. Naast de hoeves en dorpshuizen in natuursteen staan aan de rand van de dorpen ook **nieuwere verkavelingen**.",
    ],
    bouw: {
      kop: "Nieuwbouw op open grond, en bronnen onder de weide",
      alineas: [
        "Rond de bronnen van de Sûre is de grond nat. In de laagtes staan de weiden in de winter verzadigd, en een bouwput of een kelder in aanbouw loopt daar snel vol. **Pomp het water eerst weg en droog daarna.** Een droger haalt vocht uit vloer en muren, niet het water dat nog in de put staat.",
        "Op het open plateau speelt **de wind**. Een ruwbouw koelt sterk af, en een verse chape ligt in een ruimte die 's nachts tot het vriespunt kan zakken. Giet u hier in het najaar, dicht dan ramen en deuren af met folie en zet een kachel bij de droger. Zo is de chape op tijd klaar voor de vloerder.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwe woning aan de rand van Sibret of Hompré.** Met 110 liter per dag droogt dit toestel ruimtes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Houdt een ruwbouw op het winderige plateau op werktemperatuur, zodat een verse chape niet tot het voorjaar nat blijft. Werkt op 400 V." },
      { key: "radiaal2250", waarom: "Voor **een keldervloer in een natte laagte**. De radiaalventilator blaast gericht over de vloer en in de hoeken, waar het vocht het langst blijft." },
      { key: "revolution", waarom: "Voor een stenen hoeve die het hele jaar koel blijft. Een adsorptiedroger blijft daar vocht opnemen, ook als het te koud is voor een condensdroger." },
    ],
    levering: {
      kop: "Levering in Vaux-sur-Sûre op afspraak",
      alinea:
        "Vaux-sur-Sûre ligt op **ruim twee uur rijden** van Aartselaar. U kiest een **leverdatum** bij de reservatie, en we spreken het uur van de levering vooraf met u af. Op de werf zet de technieker de toestellen per ruimte, controleert hij de stroomaansluiting voor een kachel en meet hij de vochtwaarden.",
    },
    afhalen: {
      kop: "Afhalen vanuit Vaux-sur-Sûre loont zelden",
      alinea:
        "Naar Aartselaar en terug is het **ruim vier uur rijden**, en bij het terugbrengen nog eens. Zelf afhalen is alleen zinvol als u één los toestel nodig hebt en toch naar de kant van Antwerpen moet. Voor een werf met kachel en droger kiest u beter voor levering met plaatsing.",
    },
    buren: ["bastenaken", "sainte-ode", "fauvillers", "leglise", "neufchateau"],
    faq: [
      {
        q: "Mijn bouwput in Vaux-sur-Sûre staat vol water. Helpt een bouwdroger?",
        a: "Niet zolang het water er staat. Laat het eerst wegpompen. Pas als er geen water meer staat en vloer en muren nog nat zijn, heeft een droger zin. Vermeld bij de reservatie hoe nat de ruimte nog is.",
      },
      {
        q: "Hoe bescherm ik een verse chape tegen de vorst op het plateau?",
        a: "Sluit de ruimte af, ook met tijdelijke folie in de raamopeningen, en houd ze met een kachel boven het vriespunt. Een chape die bevriest, kan sterkte verliezen. Zodra de temperatuur goed zit, haalt een droger het vocht weg.",
      },
      {
        q: "Rijden jullie naar Sibret, Morhet en Nives?",
        a: "Ja, we leveren in alle dorpen van Vaux-sur-Sûre. De afstanden binnen de gemeente zijn groot. Geef daarom het precieze adres door bij de reservatie, dan plant de technieker zijn route langs uw werf.",
      },
      {
        q: "Wie meet of mijn vloer droog genoeg is voor de vloerder?",
        a: "Onze technieker meet bij de plaatsing en opnieuw bij de ophaling. Welke waarde de vloer moet halen, bepaalt uw vloerder, afhankelijk van het type vloer. Met die meting in handen weet u waar u staat.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vielsalm",
    title: "Bouwdroger huren Vielsalm, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vielsalm? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vielsalm",
    kicker: "Provincie Luxemburg · het Salmdal en de coticule",
    rit: { afstand: "circa 190 km", tijd: "ongeveer twee uur" },
    intro: [
      "Vielsalm ligt in het dal van de Salm, in het noorden van de provincie Luxemburg. De streek is bekend om **de coticule**, een gele slijpsteen die uit de Ardense ondergrond gewonnen wordt. In Salmchâteau leert u er meer over. Elk jaar in juli trekken de **Macralles**, de heksen van Vielsalm, door de straten. De rit vanuit Aartselaar duurt ongeveer twee uur.",
      "Tot de gemeente horen **Grand-Halleux, Salmchâteau, Bihain en Petit-Thier**. In het dal liggen de woningen langs de rivier en de spoorlijn. Daarboven liggen dorpen op de hoogvlakte, waar de winters koud en lang zijn.",
    ],
    bouw: {
      kop: "Stenen muren en een dal waar de zon laat komt",
      alineas: [
        "Veel oudere huizen hebben dikke muren van **donkere breuksteen** en een leien dak. Zulke muren houden vocht lang vast. Plaatst u bij een renovatie nieuwe pleister of binnenisolatie, laat de muur dan **eerst zelf drogen**. Anders zit het vocht straks opgesloten achter de nieuwe laag.",
        "**In het Salmdal blijft de lucht koel en vochtig**, en een woning aan de schaduwkant krijgt in de winter weinig zon. Op de hoogte rond Bihain duren de winters lang. Een ruwbouw die daar in november nog open staat, droogt niet vanzelf, en een condensdroger alleen volstaat niet. Warm de ruimte eerst op en droog daarna.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een stenen woning aan de schaduwkant van het Salmdal.** De adsorptiedroger blijft vocht opnemen in een koude ruimte." },
      { key: "teddh30", waarom: "Voor een werf op de hoogte rond Bihain, waar de winter vroeg begint. De kachel van 30 kW op 400 V warmt een koude casco op tot de droger kan werken." },
      { key: "ttk350", waarom: "Voor een woning in Vielsalm of Grand-Halleux die per verdieping gerenoveerd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Verplaatst 4 500 m³ lucht per uur langs **een dikke stenen muur** die na een binnenrenovatie traag uitdroogt." },
    ],
    levering: {
      kop: "Levering in Vielsalm via Luik",
      alinea:
        "Vielsalm bereiken we **in ongeveer twee uur** via Luik. U kiest bij de reservatie een **leverdatum**, en omdat we in Wallonië op afspraak leveren, leggen we het uur vooraf met u vast. De technieker brengt de toestellen tot in de juiste ruimte, legt de afvoer en meet de muren. Die meting vertelt u later of u kunt schilderen of beter nog wacht.",
    },
    afhalen: {
      kop: "Afhalen vanuit Vielsalm: een dag op de baan",
      alinea:
        "Heen en terug naar ons afhaalpunt in Aartselaar kost **ongeveer vier uur**, en voor het terugbrengen rijdt u die afstand opnieuw. Voor één droger is dat veel. Bij levering halen wij de toestellen ook weer op, en hoeft u ze niet zelf in en uit de wagen te tillen.",
    },
    buren: ["gouvy", "houffalize"],
    faq: [
      {
        q: "Mag ik meteen isoleren aan de binnenkant van een stenen muur in Vielsalm?",
        a: "Pas als de muur droog genoeg is. Isoleert u een natte muur aan de binnenkant, dan sluit u het vocht op tussen steen en isolatie, met kans op schimmel. Laat de muur eerst meten. De technieker doet dat bij de plaatsing.",
      },
      {
        q: "Is een adsorptiedroger beter dan een condensdroger in een koude woning?",
        a: "In een koude ruimte wel. Een condensdroger verliest onder 15 °C veel rendement, terwijl een adsorptiedroger ook bij lage temperaturen werkt. In een verwarmde ruimte is een condensdroger zuiniger. De technieker kiest op basis van de temperatuur die hij meet.",
      },
      {
        q: "Komen jullie ook naar Bihain en de andere dorpen op de hoogte?",
        a: "Ja, we leveren in de hele gemeente. In de winter kan sneeuw de rit naar de hogere dorpen vertragen. Dan bellen we u om de levering te verplaatsen, zodat u niet voor niets op de werf wacht.",
      },
      {
        q: "Kan ik iemand anders laten tekenen bij de levering in Vielsalm?",
        a: "Ja, een aannemer, buur of familielid kan de technieker ontvangen. Vermeld de naam en het telefoonnummer bij de reservatie, dan weet de technieker wie hij ter plaatse treft en wie de toestellen tijdens de huur opvolgt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "libramont-chevigny",
    title: "Bouwdroger huren Libramont-Chevigny, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Libramont-Chevigny? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Libramont-Chevigny",
    kicker: "Provincie Luxemburg · het plateau aan de E411",
    rit: { afstand: "circa 195 km", tijd: "ongeveer twee uur" },
    intro: [
      "Libramont-Chevigny ligt **midden in de Belgische provincie Luxemburg**, op het Ardense plateau en vlak bij de E411. Buiten de streek kent men de gemeente vooral van de **landbouwbeurs van Libramont**, die elke zomer bezoekers uit het hele land trekt. Vanuit Aartselaar rijden we er ongeveer twee uur over.",
      "Bij de gemeente horen ook Recogne, Bras, Freux, Moircy, Remagne, Saint-Pierre en Sainte-Marie-Chevigny. Met een station aan de spoorlijn Brussel-Luxemburg, een ziekenhuis en scholen is Libramont **het centrum van de streek**. Rond de kern komen er daardoor nieuwe verkavelingen bij.",
    ],
    bouw: {
      kop: "Nieuwbouw rond de kern, oude hoeves in de dorpen",
      alineas: [
        "In de verkavelingen rond Libramont en Recogne draait de droging om **chape en pleisterwerk** die op tijd klaar moeten zijn voor de vloerder en de schilder. Op het plateau is het in het voor- en najaar kouder dan rond Antwerpen. Een koude chape geeft haar vocht traag af, en een condensdroger werkt pas goed boven ongeveer 15 °C. **Een bouwkachel erbij** brengt de ruimte eerst op temperatuur.",
        "In de dorpen staan hoeves van breuksteen met leien daken, en vaak wordt de stal of schuur bij de woning getrokken. Met een nieuwe vloerplaat, chape en isolatie komt er **veel water in een groot volume**, terwijl de dikke stenen muren lang koud blijven. Daar zetten we een grote droger in het midden en een ventilator die de lucht langs de koudste wand stuurt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling rond Libramont.** Haalt tot 70 liter per dag uit de lucht in ruimtes tot ongeveer 400 m³, geschikt voor een gelijkvloers met verse chape." },
      { key: "ttk650", waarom: "Voor **een verbouwde schuur of stal in Bras of Moircy**: 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Een onverwarmde werf op het plateau zakt in het tussenseizoen onder 15 °C. Deze elektrische kachel van 30 kW brengt **een groot volume** weer op temperatuur en vraagt een 400 V-aansluiting (krachtstroom)." },
      { key: "radiaal2250", waarom: "Blaast **laag en gericht over een nieuwe chape**, zodat die over de hele oppervlakte droogt en niet alleen aan de randen." },
    ],
    levering: {
      kop: "Leveren in Libramont-Chevigny",
      alinea:
        "Libramont ligt **ongeveer twee uur** van ons magazijn in Aartselaar, via de ring rond Brussel en de E411. U kiest bij de reservatie een leverdatum. In Wallonië leveren we **op afspraak**, zodat we de rit kunnen combineren met andere adressen in de provincie. De technieker zet de toestellen op hun plaats, doet een eerste vochtmeting en legt uit hoe u ze bedient.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Libramont",
      alinea:
        "Afhalen kan, maar dan rijdt u **ongeveer vier uur** heen en terug, en dat twee keer: bij het ophalen en bij het terugbrengen. Een droger is bovendien zwaar en moet rechtop vervoerd worden. Voor deze afstand is **leveren de verstandige keuze**.",
    },
    buren: ["neufchateau", "bertrix", "libin", "saint-hubert", "sainte-ode"],
    faq: [
      {
        q: "Werkt een bouwdroger op het koude plateau van Libramont?",
        a: "Ja, maar een condensdroger verliest rendement onder ongeveer 15 °C. Op een onverwarmde werf in het voor- of najaar zetten we er daarom een elektrische bouwkachel bij. Eerst warmt de ruimte op, daarna haalt de droger het vocht uit de lucht.",
      },
      {
        q: "Leveren jullie tot in Libramont, zo ver van Antwerpen?",
        a: "Ja. Het is een van onze langere ritten, ongeveer twee uur via de E411. U kiest een leverdatum bij de reservatie en we spreken het uur van levering met u af. Wat de levering kost, ziet u vooraf bij de reservatie.",
      },
      {
        q: "Hoe droog ik een tot woning verbouwde stal voor de vloerder komt?",
        a: "Met een grote droger in het midden, een ventilator die over de chape blaast en ramen en deuren dicht. Een stal met dikke stenen muren en een nieuwe betonplaat bevat veel water. Laat het restvocht meten voor de vloerder begint, en spreek af wanneer u opnieuw meet.",
      },
      {
        q: "Bedoelt u de Belgische provincie Luxemburg of het groothertogdom?",
        a: "De Belgische provincie. Libramont-Chevigny ligt in de Belgische provincie Luxemburg, en daar leveren we. De provincie deelt haar naam met het buurland, maar het Groothertogdom Luxemburg valt niet onder ons levergebied.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "neufchateau",
    title: "Bouwdroger huren Neufchâteau, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Neufchâteau? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Neufchâteau",
    kicker: "Provincie Luxemburg · arrondissementshoofdplaats op de hoogte",
    rit: { afstand: "circa 205 km", tijd: "ruim twee uur" },
    intro: [
      "Neufchâteau is **de hoofdplaats van het gelijknamige arrondissement** in de Belgische provincie Luxemburg. Het stadje ligt ten zuiden van Libramont, vlak bij de E411, en buiten de kern ligt **het meer van Neufchâteau** in het bos. Vanuit Aartselaar zijn we er in ruim twee uur.",
      "Bij de gemeente horen ook Longlier, Hamipré, Grapfontaine en Tournay. Het is een landelijke gemeente met **veel bos en weiland**, waar oude dorpshuizen en nieuwere woningen langs de invalswegen elkaar afwisselen.",
    ],
    bouw: {
      kop: "Dorpshuizen van steen en woningen aan de bosrand",
      alineas: [
        "De oudere huizen in de kern en de dorpen zijn opgetrokken uit natuursteen, met leien op het dak en muren die soms een halve meter dik zijn. Zo'n muur heeft **geen vochtkering** en blijft in de winter koud. Wie er nieuw pleisterwerk laat zetten, droogt dus een koude, zware massa en geen dunne binnenwand.",
        "Aan de bosrand en rond het meer is de lucht vaak vochtig, en 's ochtends blijft de mist er lang hangen. Een nieuwbouwwoning die daar onder dak komt, raakt haar bouwvocht niet kwijt door te verluchten. **Een droger met ramen en deuren dicht** werkt sneller dan een open raam dat vochtige buitenlucht binnenlaat.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor één kamer met nieuw pleisterwerk in een stenen dorpshuis.** Compact, tot 50 liter per dag in ruimtes tot ongeveer 250 m³." },
      { key: "ttk350", waarom: "Voor **een nieuwbouwwoning langs de invalswegen van Neufchâteau**, waar chape en pleisterwerk tegelijk moeten drogen: 70 liter per dag." },
      { key: "ttv4500", waarom: "Tegen een dikke wand van natuursteen blijft een laag verzadigde lucht hangen. Deze ventilator van 4 500 m³/u blaast die weg, zodat de droger er vat op krijgt." },
      { key: "teddh20", waarom: "**Voor een kleinere ruimte** in een oud huis dat de winter onverwarmd doorkwam. Deze kachel van 20 kW op 400 V brengt de ruimte eerst boven 15 °C, daarna begint de droging." },
    ],
    levering: {
      kop: "Leveren in Neufchâteau en de dorpen",
      alinea:
        "We rijden **ruim twee uur** tot in Neufchâteau. U kiest bij de reservatie een leverdatum, en omdat we in Wallonië **op afspraak** leveren, bellen we vooraf om het uur vast te leggen. In een dorpskern met smalle straten neemt de technieker een steekkar mee. Hij plaatst elk toestel in de ruimte waar het moet staan en zet het aan.",
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Neufchâteau",
      alinea:
        "Tot in Aartselaar en terug bent u **ruim vier uur onderweg**. Tel daar het terugbrengen bij, en afhalen kost u twee halve dagen. Een droger is ook zwaar en moet rechtop in de auto. **Leveren ligt hier voor de hand.**",
    },
    buren: ["libramont-chevigny", "leglise", "bertrix", "vaux-sur-sure"],
    faq: [
      {
        q: "Waarom droogt mijn stenen huis in Neufchâteau zo traag na een renovatie?",
        a: "Een muur van natuursteen zonder vochtkering is dik en koud, en geeft zijn water langzaam af. Dat ligt niet aan de droger maar aan de muur. Reken eerder op weken dan op dagen, en laat bij de start een vochtmeting doen als vergelijkingspunt.",
      },
      {
        q: "Mag ik het raam openzetten terwijl de droger draait?",
        a: "Liever niet. Rond Neufchâteau is de buitenlucht vaak zelf vochtig, vooral bij het bos en het meer. Met een open raam droogt het toestel ook de buitenlucht en verloopt de droging trager. Houd ramen en deuren dicht zolang de droger werkt.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Vermeld bij de reservatie ook wie de technieker ter plaatse ontvangt, zodat we de levering en de ophaling met de juiste persoon kunnen afspreken.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een dorpswoning in Longlier of Hamipré?",
        a: "Voor een woning met twee bouwlagen volstaat vaak een droger per verdieping, eventueel met een ventilator in de natste ruimte. Geef bij de reservatie de oppervlakte door en wat er vernieuwd is, dan stellen we de combinatie voor uw huis samen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "saint-hubert",
    title: "Bouwdroger huren Saint-Hubert, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Saint-Hubert? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Saint-Hubert",
    kicker: "Provincie Luxemburg · de basiliek in het woud",
    rit: { afstand: "circa 185 km", tijd: "ongeveer twee uur" },
    intro: [
      "Saint-Hubert, in het Nederlands Sint-Hubert, is gegroeid rond **de basiliek van de heilige Hubertus**, de beschermheilige van de jagers. Het stadje ligt midden in **de uitgestrekte bossen** van de Ardennen, ongeveer twee uur rijden van ons magazijn in Aartselaar.",
      "Bij de gemeente horen ook Arville, Awenne, Hatrival, Mirwart en Vesqueville, dorpen op open plekken in het woud. Mirwart is bekend om zijn kasteel. Het is een dunbevolkte streek, waar **de huizen vaak ver uit elkaar liggen**.",
    ],
    bouw: {
      kop: "Oude stadshuizen rond de basiliek en huizen in de bosdorpen",
      alineas: [
        "In het centrum staan oudere huizen van steen en baksteen dicht rond de basiliek en het plein. Veel ervan hebben een kelder en muren zonder vochtkering. Bij een renovatie wilt u weten of het water in de muur bouwvocht is of uit de grond opstijgt. **Een vochtmeting op verschillende hoogtes** maakt dat verschil zichtbaar.",
        "In de bosdorpen blijft het na een regenperiode lang vochtig, want de bomen houden de zon tegen en de grond droogt traag op. Een tweede verblijf dat de winter onverwarmd heeft gestaan, heeft **koude muren en vochtige lucht** binnen. Daar begint de droging met warmte en pas daarna met een droger.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koude kelder in het centrum.** Deze adsorptiedroger neemt ook bij lage temperatuur nog vocht op en droogt via slangen." },
      { key: "teddh20", waarom: "Voor **een vakantiewoning in het bos die de winter onverwarmd doorkwam**. De kachel van 20 kW op 400 V brengt de ruimte boven 15 °C, zodat de droger daarna rendement haalt." },
      { key: "ttk350", waarom: "Voor een stadswoning bij de basiliek die per verdieping gerenoveerd wordt: 70 liter per dag, in ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Zet de stilstaande, vochtige lucht in beweging in een huis dat lang dicht heeft gestaan, zodat **de droger het hele volume bereikt**." },
    ],
    levering: {
      kop: "Leveren in Saint-Hubert en de bosdorpen",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer twee uur**, het laatste stuk van de E411 af en door het bos. U kiest bij de reservatie een leverdatum, en het uur spreken we op afspraak met u af. Ligt uw woning aan een bosweg of een onverharde oprit, **vermeld dat bij de reservatie**. Dan weet de technieker tot waar de bestelwagen kan.",
    },
    afhalen: {
      kop: "Afhalen vanuit Saint-Hubert",
      alinea:
        "Ons afhaalpunt ligt in Aartselaar, ongeveer twee uur verderop. Ophalen en terugbrengen kost u samen **ongeveer acht uur in de auto**. Laat de toestellen liever leveren: de technieker plaatst ze meteen in de juiste ruimte.",
    },
    buren: ["libin", "libramont-chevigny", "nassogne", "tellin", "tenneville"],
    faq: [
      {
        q: "Kan een droger een vakantiewoning in het woud rond Saint-Hubert opdrogen?",
        a: "Ja, zolang het vocht van binnen komt: condens na een koude winter of bouwvocht na werken. Begin met een kachel om de muren op te warmen en zet daarna de droger aan. Dringt er water binnen via het dak of een muur, laat dat dan eerst herstellen.",
      },
      {
        q: "Welk toestel past in een koude kelder in het centrum?",
        a: "In een koude kelder werkt een adsorptiedroger beter dan een condensdroger, omdat hij met een droogmiddel werkt en minder afhangt van de temperatuur. Komt het water na elke regenbui terug, dan gaat het om grondvocht en lost drogen het probleem niet blijvend op.",
      },
      {
        q: "Kan de bestelwagen tot aan een woning aan een bosweg?",
        a: "Vaak wel, maar niet elke bosweg is geschikt. Meld bij de reservatie of de weg verhard is en hoe ver de woning van de straat ligt. Dan neemt de technieker een steekkar mee en spreekt hij met u af waar hij kan stoppen.",
      },
      {
        q: "Houden jullie rekening met de jacht rond Saint-Hubert?",
        a: "Tijdens een drukjacht zijn sommige boswegen tijdelijk afgesloten. Weet u dat er op de dag van levering of ophaling in uw buurt gejaagd wordt, laat het ons dan weten. Dan stemmen we de route en het uur van levering daarop af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "libin",
    title: "Bouwdroger huren Libin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Libin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Libin",
    kicker: "Provincie Luxemburg · Redu en Transinne",
    rit: { afstand: "circa 180 km", tijd: "ongeveer twee uur" },
    intro: [
      "Libin bestaat uit verspreide Ardense dorpen op het plateau tussen Saint-Hubert en Daverdisse. Twee ervan kent men ver buiten de streek: Transinne, met het **Euro Space Center** vlak bij de E411, en Redu, het **boekendorp** met zijn antiquariaten in oude boerenhuizen.",
      "Verder horen Anloy, Ochamps en Villance bij de gemeente. Het zijn kleine kernen tussen bos en weiland, met oude woningen die stilaan gerenoveerd worden en nieuwbouw aan de dorpsrand. Vanuit Aartselaar rijden we er **ongeveer twee uur** over.",
    ],
    bouw: {
      kop: "Boerenhuizen van steen die een tweede leven krijgen",
      alineas: [
        "Typisch voor de streek zijn **boerenhuizen van breuksteen** waarin woning en stal onder één dak zitten. Wie zo'n huis verbouwt, maakt van de stal een leefruimte met een nieuwe betonvloer, chape en isolatie. Daarmee komt er in één keer veel water in een ruimte waar de oude muren koud blijven tot het huis een tijd verwarmd is.",
        "In Redu en Anloy staan de huizen dicht tegen elkaar, sommige met **een gewelfde kelder** die ook in de zomer koel blijft. Wordt het gelijkvloers na een verbouwing een winkel of atelier, dan hebt u een droger nodig die ook in een koele ruimte blijft werken.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een stal die tot leefruimte wordt verbouwd.** Haalt tot 110 liter per dag uit de lucht, voor volumes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Legt een luchtstroom **vlak over de nieuwe chape** in een verbouwde stal, zodat die gelijkmatig opdroogt." },
      { key: "revolution", waarom: "Voor **een gewelfde kelder in Redu of Anloy**, die ook in de zomer te koel blijft voor een condensdroger. Deze adsorptiedroger werkt daar wel." },
      { key: "ttk170", waarom: "Een compact toestel voor **een winkel of atelier op het gelijkvloers** na een kleine verbouwing: 50 liter per dag, tot ongeveer 250 m³." },
    ],
    levering: {
      kop: "Leveren in Libin, Redu en Transinne",
      alinea:
        "Libin ligt vlak bij de E411, op **ongeveer twee uur** van Aartselaar. U kiest een leverdatum bij de reservatie, en het uur van levering spreken we met u af. In de smalle kern van Redu is er weinig plaats om te laden. Laat daarom vooraf weten of er **een oprit of parkeerplek** bij het huis is.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Libin",
      alinea:
        "Heen en terug rijdt u **ongeveer vier uur**, en dat twee keer. Afhalen kost u zo meer tijd dan de opvolging van de droging zelf. **Laat de toestellen leveren**: de technieker plaatst ze en haalt ze op de afgesproken dag weer op.",
    },
    buren: ["saint-hubert", "libramont-chevigny", "daverdisse", "tellin"],
    faq: [
      {
        q: "Hoe droog ik een stal die bij mijn woning in Libin getrokken wordt?",
        a: "Zet een grote droger in het midden van de ruimte, een ventilator over de nieuwe vloer en houd ramen en deuren dicht. Een nieuwe betonplaat met chape bevat veel water, en de oude muren blijven lang koud. Een vochtmeting bij de start toont u later hoeveel vooruitgang er is.",
      },
      {
        q: "Is er in Redu plaats om de bestelwagen te laten staan?",
        a: "In de kern van het boekendorp zijn de straten smal en in het weekend druk. Meld bij de reservatie of er een oprit of parkeerplaats bij het huis is. Op een weekdag verloopt de levering meestal vlotter, en de technieker neemt een steekkar mee voor het laatste stuk.",
      },
      {
        q: "Werkt een condensdroger in een gewelfde kelder?",
        a: "Een condensdroger verliest rendement zodra de temperatuur onder ongeveer 15 °C zakt, en een gewelfde kelder blijft vaak koeler. Een adsorptiedroger werkt daar beter, omdat hij vocht opneemt met een droogmiddel in plaats van via een koud oppervlak.",
      },
      {
        q: "Hoe lang heeft de technieker nodig om alles te plaatsen?",
        a: "Voor een woning rekent u op een halfuur tot een uur. Hij zet de toestellen per droogzone, legt de afvoer van het condenswater, doet een eerste vochtmeting en toont u hoe u alles bedient. Bij een grote verbouwing duurt het langer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tellin",
    title: "Bouwdroger huren Tellin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tellin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tellin",
    kicker: "Provincie Luxemburg · op de rand van Famenne en Ardennen",
    rit: { afstand: "circa 170 km", tijd: "bijna twee uur" },
    intro: [
      "Tellin ligt **op de grens tussen de Famenne en de Ardennen**, op de smalle kalkstrook die men de **Calestienne** noemt. Ten zuiden van het dorp begint het bos dat doorloopt tot Saint-Hubert. Vanuit Aartselaar rijden we er bijna twee uur over.",
      "Bij de gemeente horen ook Bure, Grupont en Resteigne. Grupont ligt in het dal van de Lomme, Resteigne met zijn kasteel aan de Lesse. Binnen een paar kilometer rijdt u hier van **open kalkgraslanden naar dichte bossen**.",
    ],
    bouw: {
      kop: "Huizen van kalksteen en huizen in het dal",
      alineas: [
        "De oudere woningen zijn hier vaak opgetrokken uit **grijze kalksteen** van de streek. Dat is een harde, koude steen, en in een muur zonder vochtkering kan grondvocht onderaan opstijgen. Na een renovatie met nieuw pleisterwerk wilt u het bouwvocht er snel uit, zonder het te verwarren met opstijgend vocht.",
        "In Grupont en Resteigne staan huizen dicht bij het water, waar de grond nat is en de lucht 's ochtends vochtig. Een gelijkvloers of kelder in het dal droogt na een verbouwing het best met ramen en deuren dicht, en met **een droger die ook bij lage temperatuur blijft werken**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpswoning van kalksteen die volledig gerenoveerd wordt.** Tot 70 liter per dag, in ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een kelder in het dal van de Lomme of de Lesse**, waar het te koud blijft voor een condensdroger. Deze adsorptiedroger werkt via slangen." },
      { key: "ttv4500", waarom: "Tegen een koude kalksteenmuur blijft een laag natte lucht hangen. Deze ventilator blaast die weg, zodat **de wand sneller droogt**." },
      { key: "teddh30", waarom: "Voor **een grote verbouwing in Bure of Tellin** in het voorjaar. De kachel van 30 kW op krachtstroom brengt een onverwarmd volume boven 15 °C, waar de droger rendement haalt." },
    ],
    levering: {
      kop: "Leveren in Tellin, Bure, Grupont en Resteigne",
      alinea:
        "Tellin ligt vlak bij de E411, op **bijna twee uur** van Aartselaar. Bij de reservatie legt u de leverdatum vast. Omdat we in Wallonië **op afspraak** leveren, leggen we het uur samen met u vast en combineren we uw adres met andere leveringen rond de Famenne. De technieker plaatst de toestellen en toont waar het condenswater heen gaat.",
    },
    afhalen: {
      kop: "Afhalen vanuit Tellin",
      alinea:
        "Tot in Aartselaar en terug rijdt u **bijna vier uur**, zonder file op de ring rond Brussel. Wie afhaalt, maakt die rit twee keer. **Leveren is hier de praktische keuze.**",
    },
    buren: ["wellin", "rochefort", "nassogne", "saint-hubert"],
    faq: [
      {
        q: "Is vocht in een kalksteenmuur in Tellin bouwvocht of opstijgend vocht?",
        a: "Dat hangt af van waar het zit en of het terugkomt. Bouwvocht zit verspreid in vers pleisterwerk en verdwijnt met drogen. Opstijgend vocht zit onderaan de muur en komt telkens terug. Een vochtmeting op verschillende hoogtes maakt het verschil duidelijk.",
      },
      {
        q: "Hoe droog ik een huis in Grupont dicht bij de Lomme?",
        a: "Houd ramen en deuren dicht, want de lucht in het dal is zelf vaak vochtig. Zet de droger in de natste ruimte en een ventilator tegen de koudste muur. In een koude kelder werkt een adsorptiedroger beter dan een condensdroger.",
      },
      {
        q: "Hoe lang blijft een droger staan in een gerenoveerd kalksteenhuis?",
        a: "Dat hangt af van de dikte van het pleisterwerk of de chape, de temperatuur en de luchtvochtigheid. Dikke, koude muren drogen trager dan een dunne binnenwand. Laat het restvocht meten voor u afwerkt, en verleng de huur als de waarden nog te hoog zijn.",
      },
      {
        q: "Leveren jullie ook in de Famenne?",
        a: "Ja, Tellin valt binnen ons levergebied, al is het een van de langere ritten. Daarom bundelen we de leveringen in de streek. U kiest een leverdatum en we spreken het uur met u af, zodat u niet de hele dag thuis hoeft te wachten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wellin",
    title: "Bouwdroger huren Wellin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wellin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wellin",
    kicker: "Provincie Luxemburg · dorpen van natuursteen op de Calestienne",
    rit: { afstand: "circa 165 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Wellin ligt **in het noordwesten van de Belgische provincie Luxemburg**, tegen de grens met de provincie Namen en vlak bij de E411. De gemeente ligt op de kalkrug van de **Calestienne**, tussen de vlakke Famenne in het noorden en de beboste Ardennen in het zuiden. Vanuit Aartselaar zijn we er in ruim anderhalf uur.",
      "Bij de gemeente horen ook Halma, Chanly, Lomprez en Sohier. Het zijn **kleine dorpen van grijze natuursteen**, met hoeves en dorpshuizen rond de kerk en daartussen weiland en bos.",
    ],
    bouw: {
      kop: "Natuursteen, kalkgrond en oude hoeves",
      alineas: [
        "Op de Calestienne zakt regenwater snel weg in de kalkrijke ondergrond, maar de huizen zelf zijn gebouwd uit **koude kalksteen**. Een gerenoveerde dorpswoning in Sohier of Chanly heeft daardoor dikke muren die lang koud blijven, ook als de verwarming weer aanstaat. Met **een bouwkachel bij de start** komt de droger sneller op rendement.",
        "Veel oude hoeves worden hier omgebouwd tot woning of vakantiewoning. Dat brengt een nieuwe vloer, isolatie en veel pleisterwerk mee, in **een groot en hoog volume**. Daar zetten we een grote droger en een ventilator die de lucht laat circuleren, zodat er geen natte hoeken achterblijven.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve die tot vakantiewoning wordt verbouwd.** Tot 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "teddh20", waarom: "Warmt **een koude natuurstenen kamer** in Sohier of Chanly op tot boven 15 °C, zodat een condensdroger rendement haalt. Vraagt een 400 V-aansluiting." },
      { key: "ttk170", waarom: "Voor **een badkamer of slaapkamer** in een dorpshuis van Wellin: compact, 50 liter per dag en 0,75 kW." },
      { key: "ttv4500", waarom: "Laat de lucht circuleren in **een hoge ruimte onder het dak van een hoeve**, met 4 500 m³/u bij een verbruik van 0,2 kW." },
    ],
    levering: {
      kop: "Leveren in Wellin en de dorpen eromheen",
      alinea:
        "Wellin ligt **ruim anderhalf uur** van Aartselaar, via de ring rond Brussel en de E411. De leverdatum kiest u zelf bij de reservatie. In Wallonië leveren we op afspraak, zodat we uw adres kunnen combineren met andere leveringen rond Rochefort en de Famenne. De technieker plaatst de toestellen per ruimte en doet **een eerste vochtmeting**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Wellin",
      alinea:
        "Vanuit Wellin bent u **ruim drie uur onderweg** heen en terug, en die rit maakt u twee keer. Een droger is zwaar en moet rechtop vervoerd worden. **Laat de toestellen liever leveren.**",
    },
    buren: ["tellin", "rochefort", "daverdisse"],
    faq: [
      {
        q: "Hoe pak ik een verbouwde hoeve in Wellin aan met bouwdrogers?",
        a: "Werk per zone: een grote droger in de ruimte met de nieuwe vloer, een kleinere in de slaapkamers met vers pleisterwerk en een ventilator voor de hoge ruimtes. Geef bij de reservatie de oppervlakte door en wat er vernieuwd is, dan stellen we de combinatie samen.",
      },
      {
        q: "Waarom blijft een natuurstenen muur in Sohier zo lang koud?",
        a: "Kalksteen is zwaar en dicht, en een muur van een halve meter of meer warmt traag op. Zolang de muur koud is, slaat er vocht op neer. Een kachel bij de start en een droger met ramen en deuren dicht lossen dat sneller op.",
      },
      {
        q: "Kan ik een droger huren voor een vakantiewoning die ik niet zelf bewoon?",
        a: "Ja. Spreek bij de reservatie af wie de technieker binnenlaat bij levering en ophaling. Vraag bij de plaatsing hoe het condenswater wordt afgevoerd, zodat de droger niet stilvalt met een volle bak terwijl u weg bent.",
      },
      {
        q: "Hoe lang is de rit van Aartselaar naar Wellin?",
        a: "Ruim anderhalf uur via de ring rond Brussel en de E411, in de spits langer. Na uw reservatie met leverdatum bellen we om het uur af te spreken. Zo hoeft u niet de hele dag vrij te houden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bouillon",
    title: "Bouwdroger huren Bouillon, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bouillon? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bouillon",
    kicker: "Provincie Luxemburg · de Semoislus onder de burcht",
    rit: { afstand: "circa 205 km", tijd: "ruim twee uur" },
    intro: [
      "Bouillon ligt in **een diepe lus van de Semois**, vlak bij de Franse grens. Boven het stadje staat de burcht van Godfried van Bouillon op een rotskam. Beneden volgen de huizen de bocht van de rivier, met leien daken en gevels in donkere Ardense steen. Vanuit Aartselaar rijden we er ruim twee uur over.",
      "Rond het stadje liggen dorpen als **Rochehaut, Corbion, Noirefontaine en Poupehan**, sommige hoog op het plateau, andere diep aan het water. Veel woningen in de streek zijn tweede verblijven, gîtes of vakantiehuizen. Ze staan een deel van het jaar leeg, en dat merkt u aan het vocht.",
    ],
    bouw: {
      kop: "Leisteen, schist en woningen die maanden leeg staan",
      alineas: [
        "Oudere huizen in de vallei hebben dikke muren in **breuksteen uit de streek**, schist en zandsteen, meestal zonder vochtkering. Aan de kant van de helling staat de achtermuur vaak deels tegen de grond. Die muur blijft na een natte herfst lang koel en vochtig, en nieuw pleisterwerk droogt erop traag. De technieker doet bij de plaatsing een **vochtmeting**, zodat u weet welk deel bouwvocht is en welk deel uit de helling komt.",
        "Een vakantiewoning die de hele winter onverwarmd en gesloten blijft, ruikt in het voorjaar muf en krijgt schimmel achter de kasten. Met **een kachel en een droger** brengt u zo'n huis weer in orde voor het seizoen begint. Verbouwt u voor de zomerverhuur, plan dan genoeg droogtijd in: chape en pleisterwerk moeten droog zijn voor de eerste gasten aankomen.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koude vakantiewoning in de Semoisvallei.** Deze adsorptiedroger blijft vocht opnemen in ruimtes waar het in de winter amper vijf graden is." },
      { key: "teddh20", waarom: "Warmt een tweede verblijf op dat maanden onverwarmd stond. Een condensdroger werkt pas goed **boven 15 °C**. Deze kachel vraagt een aansluiting op 400 V (krachtstroom)." },
      { key: "ttk350", waarom: "**Voor een stenen woning die u per verdieping renoveert.** Hij haalt tot 70 liter per dag uit een ruimte tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging langs **de achtermuur tegen de helling**, zodat de vochtige luchtlaag niet tegen het pleisterwerk blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Bouillon: over de E411 en dan de vallei in",
      alinea:
        "Bouillon is een van onze verste adressen: ruim twee uur rijden over Brussel en Namen, met als laatste stuk de bochtige wegen de vallei in. Bij de reservatie kiest u **een leverdatum**; het uur spreken we met u af. In het centrum en in de dorpen langs de rivier zijn de straten smal en steil. Laat ons vooraf weten of de bestelwagen tot aan de deur kan, dan neemt de technieker **een steekkar** mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is vanuit Bouillon geen optie",
      alinea:
        "Ons afhaalpunt ligt ruim twee uur rijden van Bouillon. U bent dus **ruim vier uur onderweg** om een toestel op te halen, en na de huurperiode nog eens om het terug te brengen. Laat ons liever leveren: de technieker plaatst de toestellen, legt de afvoer en haalt alles op het afgesproken moment weer op.",
    },
    buren: ["paliseul", "herbeumont", "florenville", "vresse-sur-semois"],
    faq: [
      {
        q: "Gaat het om Bouillon in België, niet in Frankrijk?",
        a: "Ja. Deze pagina gaat over Bouillon in de Belgische provincie Luxemburg, vlak bij de Franse grens. Ligt uw werf net over de grens in Frankrijk, neem dan contact met ons op voor u reserveert. Dan bekijken we samen wat mogelijk is.",
      },
      {
        q: "Mijn vakantiewoning stond de hele winter leeg en ruikt muf. Wat helpt?",
        a: "Eerst opwarmen, dan drogen. Een kachel brengt de ruimtes boven vijftien graden, daarna haalt een droger het vocht uit lucht, muren en meubels. Schimmel achter de kasten moet u apart reinigen. De droger helpt voorkomen dat hij terugkomt, maar verwijdert hem niet.",
      },
      {
        q: "Kunnen jullie leveren in Rochehaut of Poupehan?",
        a: "Ja, in alle dorpen van de gemeente. De wegen naar de dorpen aan de rivier zijn smal en steil. Geef bij de reservatie het volledige adres door en beschrijf kort de toegang, dan weet de technieker vooraf of hij een steekkar nodig heeft.",
      },
      {
        q: "Waarom duurt drogen in een oud huis in de vallei zo lang?",
        a: "Dikke muren in breuksteen houden veel water vast en geven het traag af, vooral aan de kant waar de grond tegen de muur staat. De vochtige lucht in het rivierdal vertraagt het nog. Reken op enkele weken. Met een vochtmeting bij de start ziet u later hoeveel vooruitgang er is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bertrix",
    title: "Bouwdroger huren Bertrix, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bertrix? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bertrix",
    kicker: "Provincie Luxemburg · de leisteengemeente op het plateau",
    rit: { afstand: "circa 195 km", tijd: "ongeveer twee uur" },
    intro: [
      "Bertrix is **een leisteengemeente**. Eeuwenlang werd hier lei gewonnen in ondergrondse groeven, en een daarvan kunt u vandaag als museum bezoeken. In de dorpen ziet u het nog: bijna elk ouder huis heeft een leien dak, vaak ook een gevel bekleed met lei.",
      "Het centrum ligt **op het Ardense plateau**, met nieuwere woonwijken en een bedrijvenzone aan de rand. Naar het zuiden daalt de gemeente af naar de Semois, waar Cugnon en Auby-sur-Semois in de vallei liggen. Ook Jehonville en Orgeo horen bij Bertrix. Vanuit Aartselaar rijden we er ongeveer twee uur over.",
    ],
    bouw: {
      kop: "Leisteen op het dak, nieuwbouw op het plateau",
      alineas: [
        "Op het plateau komen er geregeld **nieuwe woningen** bij, met een verse chape en nieuw pleisterwerk. Het klimaat is er koeler en natter dan in Vlaanderen. Een nieuwbouw die in de herfst wind- en waterdicht wordt, droogt zonder hulp zelden voor de winter. **Een droger met een ventilator** over de vloer haalt die achterstand in.",
        "Bij een oudere woning met **een gevel bekleed met lei** zit het vocht vaak achter de leien, in een muur die moeilijk kan uitdampen. Vernieuwt u de gevel of bepleistert u de binnenkant opnieuw, dan droogt die muur traag. In Cugnon en Auby komt daar **de vochtige lucht van de Semois** bij, en staan huizen vaak half tegen de helling.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwbouw op het plateau** met chape op het hele gelijkvloers. De Ultimate haalt tot 110 liter per dag uit een ruimte tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast **laag en gericht over een verse chape**, zodat de vloer gelijkmatig droogt en niet alleen aan de bovenkant." },
      { key: "ttk350", waarom: "**Voor een oudere woning met leien gevel** die u per verdieping opknapt: tot 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "Brengt **een onverwarmde ruwbouw** in de Ardense winter op temperatuur, zodat de condensdroger goed werkt. Hij heeft een aansluiting op 400 V nodig." },
    ],
    levering: {
      kop: "Leveren in Bertrix: over de E411 tot op het plateau",
      alinea:
        "Vanuit Aartselaar rijden we over Brussel en Namen de E411 af, tot in het hart van de provincie Luxemburg. **Reken op ongeveer twee uur.** U kiest bij de reservatie een leverdatum, en het uur spreken we met u af, zodat we de ritten in de streek kunnen combineren. De technieker plaatst de toestellen per droogzone en noteert bij de start de vochtwaarden van vloer en muur.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vier uur rijden voor één toestel",
      alinea:
        "Ons afhaalpunt ligt ongeveer twee uur van Bertrix. Een toestel ophalen kost u dus **ongeveer vier uur rijden**, en het terugbrengen nog eens zoveel. Voor een werf op het plateau is levering de logische keuze: de technieker brengt de toestellen en stelt ze ter plaatse in.",
    },
    buren: ["paliseul", "herbeumont", "libramont-chevigny", "neufchateau"],
    faq: [
      {
        q: "Hoe lang moet een chape drogen in een nieuwbouw in Bertrix?",
        a: "Als vuistregel geldt ongeveer een week per centimeter dikte, en in het koele Ardense klimaat duurt het eerder langer. Met een droger en een ventilator over de vloer gaat het sneller. Laat de vochtigheid meten voor u parket of tegels legt; de technieker doet een eerste meting bij de start.",
      },
      {
        q: "Droogt een muur achter leien gevelbekleding ook met een bouwdroger?",
        a: "Langs de binnenkant wel: de droger haalt het vocht uit pleisterwerk en muur aan de binnenzijde. Komt er water achter de leien omdat de gevel lekt, laat dan eerst dat lek herstellen. Anders droogt u binnen wat buiten telkens opnieuw nat wordt.",
      },
      {
        q: "Werkt een condensdroger in een koude ruwbouw op het plateau?",
        a: "Onder ongeveer vijftien graden verliest een condensdroger veel rendement, en in de Ardense winter is een ruwbouw bijna altijd kouder. Zet er dan een elektrische bouwkachel bij, of kies een adsorptiedroger, die ook in de kou blijft werken.",
      },
      {
        q: "Leveren jullie tot in de provincie Luxemburg?",
        a: "Ja, al is het een van onze verste ritten. U kiest online een leverdatum, daarna spreken we het uur met u af. Zo kunnen we leveringen in Bertrix en de omliggende gemeenten combineren en hoeft u niet de hele dag op de werf te wachten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "paliseul",
    title: "Bouwdroger huren Paliseul, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Paliseul? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Paliseul",
    kicker: "Provincie Luxemburg · dorpen op het plateau tussen bos en weide",
    rit: { afstand: "circa 190 km", tijd: "ongeveer twee uur" },
    intro: [
      "Paliseul ligt **op het Ardense plateau**, ten noorden van de Semoisvallei. Naast Paliseul zelf horen Carlsbourg, Maissin, Offagne, Fays-les-Veneurs, Nollevaux en Opont bij de gemeente. Elk dorp heeft een kern van stenen huizen, met daarrond weiland en bos. Vanuit Aartselaar rijden we er ongeveer twee uur over.",
      "Op de hoogte is het landschap open, op de flanken bebost. U woont hier hoger en droger dan in de vallei, maar **de Ardense winter is koud en nat**. Een werf ligt daardoor langer stil dan in Vlaanderen, en wat in de herfst gegoten of bepleisterd wordt, droogt traag.",
    ],
    bouw: {
      kop: "Oude hoeves in breuksteen en verbouwingen tot woning",
      alineas: [
        "In de dorpen staan veel **langgevelhoeves en oude schuren** in breuksteen, met een leien dak. Verbouwt u zo'n schuur tot woning, dan giet u een nieuwe vloer op grond die nooit droog lag en bepleistert u muren die alleen hooi en vee gekend hebben. Daar zit veel bouwvocht in. De technieker doet bij de plaatsing een **vochtmeting** en zet de toestellen waar het vocht het hoogst is.",
        "Op het plateau komen ook nieuwe woningen bij, vaak met **een chape op vloerverwarming**. Die verwarming mag pas aan wanneer de chape oud genoeg is, en dan volgens het opstookschema van de leverancier. In de weken daarvoor drogen **een droger en een ventilator** de vloer.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een verbouwde hoeve of schuur.** Tot 70 liter per dag in ruimtes tot ongeveer 400 m³, voldoende voor een gelijkvloers in breuksteen met nieuw pleisterwerk." },
      { key: "radiaal2250", waarom: "Blaast **over een chape op vloerverwarming** zolang de verwarming nog niet aan mag, zodat de vloer gelijkmatig droogt." },
      { key: "teddh20", waarom: "Een **ongeïsoleerde schuur** komt in de winter niet vanzelf boven vijftien graden. Deze kachel op 400 V brengt de ruimte eerst op temperatuur." },
      { key: "ttk170", waarom: "**Voor één kamer of een badkamer** in een dorpswoning. Compact, tot 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
    ],
    levering: {
      kop: "Leveren in Paliseul: van de E411 naar de dorpen",
      alinea:
        "We rijden langs Namen de E411 af en nemen voor het laatste stuk de landwegen van het plateau. **Reken op ongeveer twee uur.** Bij de reservatie kiest u een leverdatum; het uur spreken we met u af. De dorpen liggen ver uit elkaar, dus geef **het juiste dorp en de toegang tot de werf** door. Heeft de hoeve een erf of een onverharde oprit, vermeld dat dan, zodat de technieker weet waar hij kan lossen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een lange dag op de weg",
      alinea:
        "Ons afhaalpunt ligt ongeveer twee uur van Paliseul. Heen en terug bent u **ongeveer vier uur onderweg**, en bij het terugbrengen opnieuw. Laat ons leveren: u verliest geen dag op de E411, en de technieker zet de droger meteen op de juiste plek.",
    },
    buren: ["bouillon", "bertrix", "libin", "bievre"],
    faq: [
      {
        q: "Ik verbouw een oude schuur tot woning. Hoeveel drogers heb ik nodig?",
        a: "Dat hangt af van het volume en van de hoeveelheid nieuwe chape en pleisterwerk. Een schuur is vaak hoog en open, waardoor het volume groter uitvalt dan het vloeroppervlak doet vermoeden. Geef de afmetingen door bij de reservatie, dan stemmen we het aantal toestellen daarop af.",
      },
      {
        q: "Mag ik de vloerverwarming gebruiken om de chape te drogen?",
        a: "Pas wanneer de chape oud genoeg is, en dan volgens het opstookschema van de leverancier. Te vroeg of te hard opstoken kan scheuren geven. In de weken daarvoor drogen een bouwdroger en een ventilator de vloer zonder dat risico, ook in een koude Ardense winter.",
      },
      {
        q: "Leveren jullie ook in Opont en Nollevaux?",
        a: "Ja, in alle dorpen van Paliseul. Ze liggen verspreid over het plateau, dus vragen we het volledige adres en een korte beschrijving van de toegang. U kiest een leverdatum, wij spreken het uur met u af en de technieker weet vooraf waar hij moet zijn.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. De reservatie op de site en de bevestiging zijn in het Nederlands. Bij twijfel over een stap in de reservatie of over de keuze van de toestellen helpen we u verder.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "herbeumont",
    title: "Bouwdroger huren Herbeumont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Herbeumont? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Herbeumont",
    kicker: "Provincie Luxemburg · de kasteelruïne boven de Semois",
    rit: { afstand: "circa 205 km", tijd: "ruim twee uur" },
    intro: [
      "Herbeumont ligt **in een grote bocht van de Semois**. Boven het dorp staan de ruïnes van een middeleeuwse burcht op de rotsen. Van daaruit ziet u de rivier in lussen door de bossen lopen. Naast Herbeumont horen Martilly en Saint-Médard bij de gemeente. Vanuit Aartselaar rijden we er ruim twee uur over.",
      "De streek bestaat uit **diepe bossen en steile hellingen**, met weinig vlak land. Veel huizen staan aan de bosrand of halverwege de helling. Een flink deel ervan zijn tweede verblijven en gîtes voor wandelaars en kajakkers.",
    ],
    bouw: {
      kop: "Een huis tegen de helling, en het bos tot aan de muur",
      alineas: [
        "Een woning die **tegen de helling gebouwd** is, heeft achteraan een muur die deels onder de grond zit. Regen- en grondwater lopen daar langs, en die muur blijft het grootste deel van het jaar vochtig. Na een renovatie met nieuw pleisterwerk wilt u weten of u bouwvocht droogt of vocht dat telkens terugkomt. De technieker doet daarvoor **een vochtmeting bij de start**.",
        "Waar het bos dicht bij het huis staat, krijgt de gevel weinig zon en droogt hij na regen traag op. Binnen voelt u dat aan **koele, vochtige lucht** in de kamers aan de bosrand. In een vakantiehuis dat lang gesloten blijft, verschijnt schimmel op de plafonds. Met **een kachel en een droger** maakt u zo'n huis weer bewoonbaar.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor de koude kamer aan de kant van de helling.** Deze adsorptiedroger neemt ook vocht op als de temperatuur laag blijft." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging langs **de achtermuur die half in de helling zit**, zodat het vocht niet tegen het pleisterwerk blijft hangen." },
      { key: "ttk170", waarom: "**Voor een gîte of een kleine vakantiewoning.** Deze compacte droger haalt tot 50 liter per dag uit ruimtes tot ongeveer 250 m³." },
      { key: "teddh20", waarom: "Warmt **een huis in het bos** op dat de winter onverwarmd doorkwam, tot de droger goed werkt. Hij vraagt een aansluiting op 400 V." },
    ],
    levering: {
      kop: "Leveren in Herbeumont: de laatste kilometers door het bos",
      alinea:
        "Het is **ruim twee uur rijden**, met na de E411 nog een stuk over smalle, bochtige wegen de vallei in. Bij de reservatie kiest u een leverdatum, het uur spreken we met u af. Zo kunnen we uw levering combineren met andere adressen in de streek. Ligt het huis aan een bosweg of een steile oprit, **vermeld dat bij de reservatie**, dan neemt de technieker het juiste materiaal mee.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: ruim vier uur heen en terug",
      alinea:
        "Ons afhaalpunt ligt ruim twee uur van Herbeumont. Een toestel ophalen kost u dus **ruim vier uur heen en terug**, en na afloop moet u het nog terugbrengen. Laat liever leveren: de technieker plaatst de droger, legt de afvoerslang en haalt alles na de huurperiode weer op.",
    },
    buren: ["bertrix", "bouillon", "florenville", "chiny"],
    faq: [
      {
        q: "De achtermuur van mijn huis zit in de helling. Kan ik die droogmaken?",
        a: "Bouwvocht na een renovatie krijgt u eruit. Loopt er na elke regenbui water vanuit de helling tegen de muur, dan komt het vocht telkens terug. Dan is eerst een drainage of een vochtscherm nodig. Met een vochtmeting ziet u welk van de twee het is.",
      },
      {
        q: "Hoe krijg ik een vakantiehuis in het bos droog voor het seizoen?",
        a: "Begin enkele weken voor de eerste gasten aankomen. Warm het huis eerst op met een kachel, zet daarna een droger per verdieping en houd ramen en deuren dicht. Zo haalt u het vocht uit muren en textiel, en is de muffe geur verdwenen voor het seizoen start.",
      },
      {
        q: "Kan de bestelwagen tot aan een huis langs een bosweg?",
        a: "Vaak wel, maar niet elke bosweg is breed of verhard genoeg. Beschrijf de toegang bij de reservatie. Dan weet de technieker vooraf of hij een stuk te voet moet en neemt hij een steekkar mee voor de toestellen.",
      },
      {
        q: "Waarom komt er schimmel op het plafond van mijn huis aan de bosrand?",
        a: "Warme, vochtige binnenlucht condenseert op het koudste vlak. In een huis in de schaduw van het bos is dat vaak het plafond onder een slecht geïsoleerd dak. Een droger verlaagt de luchtvochtigheid, zodat er minder condenseert. De schimmel zelf moet u eerst reinigen."
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "daverdisse",
    title: "Bouwdroger huren Daverdisse, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Daverdisse? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Daverdisse",
    kicker: "Provincie Luxemburg · het dorp aan de Lesse",
    rit: { afstand: "circa 175 km", tijd: "bijna twee uur" },
    intro: [
      "Daverdisse ligt **aan de Lesse**, in het westen van de provincie Luxemburg, waar de rivier door een smalle, beboste vallei loopt. Naast Daverdisse zelf horen Gembes, Haut-Fays en Porcheresse bij de gemeente. Vanuit Aartselaar rijden we er bijna twee uur over.",
      "Het dorp in het dal en de dorpen op het plateau verschillen sterk. Beneden staan de huizen dicht bij het water en de bosrand. Boven is het landschap open, met weiden en **verspreide boerderijen**. Overal ziet u grijze breuksteen en leien daken.",
    ],
    bouw: {
      kop: "Stenen dorpshuizen in de vallei en op de hoogte",
      alineas: [
        "Aan de Lesse ligt de grond laag, en 's avonds en 's ochtends zakt **koude, vochtige lucht** het dal in. Een dorpshuis aan de rivier heeft vaak een kelder of een gelijkvloers in breuksteen zonder vochtkering. Na een renovatie houdt zo'n muur het water lang vast. **Een ventilator langs de wand** helpt de droger vooruit.",
        "Op het plateau, in Haut-Fays en Gembes, gaat het vaker om **een boerderij of stal die verbouwd wordt**. Daar ligt een nieuwe chape over een groot oppervlak, in een ruimte die nog niet verwarmd is. In de lange, koude winter houdt **een grote droger met een bouwkachel** zo'n werf op gang.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde stal of boerderij op het plateau.** Tot 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Brengt **een groot, onverwarmd volume** op een temperatuur waarbij de droger goed werkt. Deze kachel heeft een aansluiting op 400 V (krachtstroom) nodig." },
      { key: "ttv4500", waarom: "Blaast de vochtige lucht weg langs **de dikke stenen muur van een dorpshuis aan de Lesse**, zodat het pleisterwerk sneller droogt." },
      { key: "ttk350", waarom: "**Voor een dorpswoning in het dal** die u per verdieping renoveert: tot 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Daverdisse: de E411 af en het dal in",
      alinea:
        "We rijden over Namen de E411 af naar het zuiden en dalen het laatste stuk af naar de Lesse. **Reken op bijna twee uur.** Bij de reservatie kiest u een leverdatum, het uur spreken we met u af. Ligt de werf op een boerenerf of aan een smalle weg in het dal, **beschrijf dan de toegang**. Zo weet de technieker waar hij kan lossen en hoe hij de toestellen binnen krijgt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna vier uur rijden",
      alinea:
        "Ons afhaalpunt ligt bijna twee uur van Daverdisse. Heen en terug bent u **bijna vier uur onderweg**, en dat twee keer: bij het ophalen en bij het terugbrengen. Laat liever leveren. De technieker brengt de toestellen, meet bij de start en neemt ze na de huurperiode weer mee.",
    },
    buren: ["wellin", "libin", "paliseul"],
    faq: [
      {
        q: "Mijn huis ligt vlak bij de Lesse. Waarom blijft het gelijkvloers vochtig?",
        a: "Koude, vochtige lucht zakt in het dal naar beneden, en oude muren in breuksteen hebben meestal geen vochtkering. Het gelijkvloers blijft daardoor koel en neemt vocht op. Een droger haalt bouwvocht na een renovatie weg. Komt het vocht van onderuit, dan moet de muur zelf behandeld worden.",
      },
      {
        q: "Welke droger kies ik voor een verbouwde stal?",
        a: "Een stal heeft meestal een groot volume en een nieuwe chape over het hele oppervlak. Dan is de Ultimate de logische keuze, met een bouwkachel erbij zolang de ruimte niet verwarmd is. Geef de afmetingen door, dan bekijken we of er een tweede toestel nodig is.",
      },
      {
        q: "Leveren jullie in Porcheresse en Haut-Fays?",
        a: "Ja, in alle dorpen van de gemeente Daverdisse. Vermeld bij de reservatie het juiste dorp en de straat, want de dorpen liggen enkele kilometers uit elkaar. U kiest een leverdatum, het uur spreken we nadien met u af.",
      },
      {
        q: "Hoe weet ik wanneer de muren droog genoeg zijn om te schilderen?",
        a: "Door te meten, niet door te voelen. Een muur die droog aanvoelt, kan vanbinnen nog nat zijn. De technieker noteert bij de plaatsing de vochtwaarden. Vergelijk daarmee na enkele weken, en volg voor verf of behang de grenswaarde van de fabrikant.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "leglise",
    title: "Bouwdroger huren Léglise, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Léglise? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Léglise",
    kicker: "Provincie Luxemburg · aan de rand van het Anlierwoud",
    rit: { afstand: "circa 215 km", tijd: "ruim twee uur" },
    intro: [
      "Léglise ligt in het zuiden van de provincie Luxemburg, **tussen Neufchâteau en Habay**. Een groot deel van de gemeente ligt in **het Anlierwoud**, een uitgestrekt bos met vijvers op de open plekken. Vanuit Aartselaar rijden we er ruim twee uur over.",
      "De gemeente is groot en landelijk, met verspreide dorpen. Naast Léglise horen **Assenois, Ebly, Mellier en Witry** erbij. Rond de oude kernen staan stenen Ardense hoeves, en aan de dorpsranden komen nieuwe woningen bij, vaak dicht bij het bos.",
    ],
    bouw: {
      kop: "Hoeves aan de bosrand en nieuwbouw op natte grond",
      alineas: [
        "Dicht bij het bos blijft **de lucht vochtig**, en een gevel droogt na regen traag op. Een oude hoeve aan de rand van het Anlierwoud, met dikke stenen muren, is daardoor zelden helemaal droog. Renoveert u zo'n hoeve, dan blijft het nieuwe pleisterwerk lang nat. **Een droger met een ventilator** ernaast versnelt dat.",
        "Op sommige plaatsen is de grond zwaar en nat, met vijvers en beken in de buurt. Bij een nieuwbouw op zo'n perceel is de buitenlucht zelden droog, en **verluchten alleen volstaat niet** om chape of pleisterwerk droog te krijgen. De technieker doet bij de plaatsing een **vochtmeting** van vloer en muur, zodat u later weet wanneer u kunt afwerken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een gerenoveerde hoeve aan de bosrand**, verdieping per verdieping: tot 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "**Voor een nieuwbouw met chape op het hele gelijkvloers.** Tot 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht **over een verse chape**, zodat de vloer ook in een vochtige omgeving gelijkmatig droogt." },
      { key: "revolution", waarom: "**Voor een koude kelder of een bijgebouw** van een oude hoeve. Deze adsorptiedroger blijft werken waar het voor een condensdroger te koud is." },
    ],
    levering: {
      kop: "Leveren in Léglise: een van onze verste ritten",
      alinea:
        "Léglise ligt in het zuiden van de provincie. De rit vanuit Aartselaar over Brussel, Namen en de E411 duurt **ruim twee uur**. Bij de reservatie kiest u een leverdatum, het uur spreken we met u af, zodat we de leveringen in de streek kunnen combineren. Geef het juiste dorp en het volledige adres door: de kernen liggen **ver uit elkaar**, soms aan weerszijden van het bos.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: niet voor wie in Léglise woont",
      alinea:
        "Ons afhaalpunt ligt ruim twee uur van Léglise. Heen en terug bent u **ruim vier uur onderweg**, en u maakt die rit twee keer. Dat weegt niet op tegen een levering. De technieker brengt de toestellen tot op de werf, stelt ze in en haalt ze na de huurperiode weer op.",
    },
    buren: ["neufchateau", "habay", "fauvillers", "vaux-sur-sure"],
    faq: [
      {
        q: "Is dit de provincie Luxemburg in België of het Groothertogdom?",
        a: "Léglise ligt in de Belgische provincie Luxemburg, niet in het Groothertogdom. De twee worden vaak verward, omdat ze aan elkaar grenzen en dezelfde naam dragen. Hebt u een werf in het Groothertogdom, neem dan eerst contact met ons op.",
      },
      {
        q: "Waarom droogt mijn nieuwbouw aan de bosrand zo traag?",
        a: "Omdat de buitenlucht er zelden droog is. Wie verlucht, haalt vochtige lucht binnen in plaats van het vocht naar buiten te brengen. Houd de ramen dicht en zet een bouwdroger op het gelijkvloers. Een ventilator over de vloer versnelt het drogen van chape en pleisterwerk.",
      },
      {
        q: "Leveren jullie ook in Assenois en Ebly?",
        a: "Ja, in alle dorpen van Léglise. De gemeente is groot, dus vermeld het volledige adres bij de reservatie. U kiest een leverdatum, wij spreken het uur met u af en plannen de rit zo dat de technieker meteen op het juiste adres uitkomt.",
      },
      {
        q: "Hoeveel weken huur ik een droger voor een oude stenen hoeve?",
        a: "Reken eerder op weken dan op dagen. Dikke stenen muren met kalkmortel geven hun water traag af, vooral in een vochtige bosomgeving. Huur voor een eerste periode en gebruik de meting bij de start als vergelijkingspunt. Zijn de muren nog te nat, dan kunt u verlengen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aarlen",
    title: "Bouwdroger huren Aarlen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aarlen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aarlen",
    kicker: "Provincie Luxemburg · de hoofdstad op de heuvel",
    rit: { afstand: "circa 225 km", tijd: "ruim twee uur" },
    intro: [
      "Aarlen, in het Frans **Arlon**, is de hoofdstad van de provincie Luxemburg. De stad gaat terug op de Romeinse nederzetting Orolaunum, aan de weg van Reims naar Trier. Op een paar plaatsen in het centrum ziet u nog **Romeinse resten**.",
      "De oude stad ligt op een heuvel rond de Sint-Donatuskerk, met steile straten naar beneden. Bij de gemeente horen ook **Autelbas, Bonnert, Guirsch, Heinsch en Toernich**. Veel inwoners werken in het Groothertogdom, en daardoor wordt er in die deelgemeenten veel nieuw gebouwd. Vanuit Aartselaar rijden we er ruim twee uur over.",
    ],
    bouw: {
      kop: "Burgerhuizen op de heuvel, verkavelingen voor wie over de grens werkt",
      alineas: [
        "In de oude stad staan **burgerhuizen in natuursteen**, met hoge kamers en een kelder die deels in de helling zit. Wie zo'n huis opsplitst of opnieuw laat pleisteren, moet een groot volume drogen tussen dikke, koude muren. Kijk bij een vochtige kelder eerst of het om bouwvocht gaat of om water dat van achter de muur blijft komen. Een droger lost alleen het eerste op.",
        "In de deelgemeenten verrijzen nieuwe woningen en appartementen. Daar zit het water in **de chape en het pleisterwerk**, terwijl de vloerder en de schilder al ingepland zijn. Aarlen ligt hoog en de winters zijn er koud. Een onverwarmde werf droogt dan traag, tenzij u er warmte bij zet.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een burgerhuis met hoge plafonds** in de oude stad: 110 liter per dag, voor een volume tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor **een nieuwbouwwoning in Heinsch of Toernich** met verse chape: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "**Voor een onverwarmde winterwerf**: deze elektrische kachel van 30 kW op krachtstroom (400 V) brengt de ruimte boven 15 °C, zodat een condensdroger goed werkt." },
      { key: "revolution", waarom: "Voor **een koude kelder aan de heuvelkant**: een adsorptiedroger blijft daar vocht opnemen, ook waar een condensdroger stilvalt." },
    ],
    levering: {
      kop: "Leveren in Aarlen: over de E411 tot aan de grens",
      alinea:
        "We rijden ruim twee uur naar Aarlen, via Brussel, Namen en de E411. U kiest bij de reservatie **een leverdatum**, en omdat Aarlen in Wallonië ligt, spreken we het uur met u af. Ligt het pand in een steile straat in de oude stad, meld dat dan vooraf. De technieker brengt de toestellen binnen en zet ze per droogzone op.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een volle dag rijden",
      alinea:
        "Vanuit Aarlen bent u heen en terug **ruim vier uur onderweg**, zonder file rond Brussel. Dat is alleen de moeite als u toch in de buurt van Antwerpen bent. In alle andere gevallen laat u beter leveren, dan plaatst de technieker de toestellen meteen op de juiste plek.",
    },
    buren: ["attert", "habay", "messancy"],
    faq: [
      {
        q: "Leveren jullie in Aarlen in België of ook in het Groothertogdom?",
        a: "Aarlen is de hoofdstad van de Belgische provincie Luxemburg, niet de stad Luxemburg in het Groothertogdom. We leveren in Aarlen en alle deelgemeenten. Ligt uw werf aan de overkant van de grens, neem dan eerst contact met ons op.",
      },
      {
        q: "Is Aarlen niet te ver om een bouwdroger te laten brengen?",
        a: "Het is een lange rit van ruim twee uur, maar we leveren er wel. Bij de reservatie kiest u een leverdatum, en het uur leggen we samen vast. De technieker plaatst de toestellen en stelt ze in, net als dichter bij Antwerpen.",
      },
      {
        q: "Werkt een bouwdroger in een koude winter in Aarlen?",
        a: "Een condensdroger werkt goed boven ongeveer 15 °C. In een onverwarmde werf zakt de temperatuur in de winter ver daaronder. Zet er dan een elektrische bouwkachel bij, of kies een adsorptiedroger, die ook in de kou vocht blijft opnemen.",
      },
      {
        q: "Mijn kelder in de oude stad blijft vochtig na de renovatie. Wat nu?",
        a: "Zoek eerst uit waar het vocht vandaan komt. Bouwvocht uit nieuw pleisterwerk droogt weg met een droger en de deur dicht. Dringt er water door de muur aan de heuvelkant, dan komt het na elke regenperiode terug en helpt een droger maar tijdelijk.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "attert",
    title: "Bouwdroger huren Attert, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Attert? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Attert",
    kicker: "Provincie Luxemburg · de vallei van de Attert",
    rit: { afstand: "circa 230 km", tijd: "ruim twee uur" },
    intro: [
      "Attert ligt **ten noorden van Aarlen**, in de vallei van de gelijknamige rivier, die verderop het Groothertogdom in stroomt. Bij de gemeente horen dorpen als Nobressart, Nothomb, Thiaumont en Tontelange. De vallei is een **natuurpark**.",
      "Veel inwoners werken in het Groothertogdom. Daardoor staan er **nieuwe woningen** naast de oude, langgerekte boerderijen, en beide vragen een andere aanpak bij het drogen. Onze technieker rijdt er ruim twee uur over.",
    ],
    bouw: {
      kop: "Nieuwe woningen aan de dorpsrand, oude hoeves in het dal",
      alineas: [
        "In een nieuwbouwwoning zit het water vooral in **de chape en het pleisterwerk**. Dat moet eruit voor de parket of de tegels gelegd worden. Een woning op het open land koelt snel af, en in een koude ruimte droogt een verse chape traag. Een radiaalventilator die laag over de vloer blaast, laat de bovenlaag gelijkmatig drogen.",
        "In de **boerderijen in natuursteen** wordt vooral verbouwd: een schuur of stal wordt woonruimte, met dikke muren zonder vochtkering en vaak een nieuwe vloerplaat. Een deel van dat vocht zat er al lang voor de werken. Laat daarom eerst meten welk deel bouwvocht is, want alleen dat haalt een droger weg.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning aan de dorpsrand**: 70 liter per dag, voor een volume tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator (2 250 m³/u) blaast **laag en gericht over een verse chape**, zodat de vloer gelijkmatig droogt." },
      { key: "ttk650", waarom: "Voor **een verbouwde schuur of stal** met een groot volume en dikke stenen muren: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "teddh20", waarom: "Brengt **een onverwarmde woning** boven 15 °C, zodat de droger goed werkt. Deze kachel van 20 kW vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Attert: een lange rit, goed gepland",
      alinea:
        "Attert ligt ruim twee uur rijden van Aartselaar, voorbij Namen en Aarlen. Bij de reservatie kiest u **een leverdatum**. Het uur van de levering spreken we nadien telefonisch of per mail af. Ligt de woning aan een smalle landweg of achter een erf met een poort, beschrijf dan de toegang. Zo weet de technieker vooraf hoe hij de toestellen binnenbrengt.",
    },
    afhalen: {
      kop: "Zelf afhalen is vanuit Attert zelden zinvol",
      alinea:
        "Heen en terug naar Aartselaar rijdt u **ruim vier uur**, en dat kost u een werkdag. Een droger moet bovendien rechtop vervoerd worden. Laat hem liever leveren, dan staat hij meteen goed opgesteld.",
    },
    buren: ["aarlen", "habay"],
    faq: [
      {
        q: "Hoe lang moet een chape drogen in een nieuwbouw in Attert?",
        a: "Dat hangt af van de dikte, het type chape en de temperatuur in huis. Met een droger, de ramen dicht en een ventilator over de vloer gaat het sneller dan vanzelf. Laat het restvocht meten voor de vloerder begint.",
      },
      {
        q: "Kan ik een bouwdroger gebruiken in een verbouwde boerderij?",
        a: "Ja, voor het bouwvocht uit nieuwe chape, pleisterwerk en mortel. Een oude stenen muur zonder vochtkering trekt wel vocht uit de grond op, en dat lost een droger niet blijvend op. Laat daarom meten hoe nat de muren zijn en waar het vocht vandaan komt.",
      },
      {
        q: "Leveren jullie ook in de kleinste dorpen van de Attertvallei?",
        a: "Ja, in de hele gemeente, ook in de kleinere gehuchten. Geef bij de reservatie het volledige adres en beschrijf de toegang. Een smalle oprit of een erf met een poort is geen probleem als de technieker het vooraf weet.",
      },
      {
        q: "Gaat het hier over Attert in België?",
        a: "Ja. Attert is een gemeente in de Belgische provincie Luxemburg, tussen Aarlen en de grens met het Groothertogdom. Voor een werf aan de andere kant van de grens neemt u best eerst contact met ons op.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aubange",
    title: "Bouwdroger huren Aubange, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aubange? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aubange",
    kicker: "Provincie Luxemburg · aan het drielandenpunt",
    rit: { afstand: "circa 245 km", tijd: "ongeveer tweeënhalf uur" },
    intro: [
      "Aubange ligt in de zuidoosthoek van de provincie Luxemburg. Bij Athus komen België, Frankrijk en het Groothertogdom samen in een **drielandenpunt**. Ook **Aix-sur-Cloie, Battincourt, Halanzy en Rachecourt** horen bij de gemeente.",
      "Athus was lang een staalstad: de hoogovens bepaalden er het straatbeeld tot ze in de jaren zeventig sloten. Vandaag wonen hier veel mensen die **over de grens werken**. Oude panden worden gerenoveerd en aan de dorpsranden komt nieuwbouw. Wij rijden er ongeveer tweeënhalf uur over.",
    ],
    bouw: {
      kop: "Arbeiderswoningen in Athus, nieuwbouw aan de rand",
      alineas: [
        "In Athus staan veel **rijwoningen uit de tijd van de staalindustrie**: smal, diep en vaak met een kelder zonder vochtkering. Wie zo'n huis opknapt, brengt nieuw pleisterwerk en soms een nieuwe chape aan in kleine kamers. Een compact toestel per verdieping, met de deur dicht, droogt daar beter dan één groot toestel in de gang.",
        "Aan de randen van de deelgemeenten verrijzen **nieuwe woningen en appartementen**. Daar ligt de opleverdatum vast en moet de chape droog zijn voor de vloerder komt. Een ventilator die de lucht door het hele huis laat stromen, helpt ook de natste hoeken op te drogen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een arbeiderswoning in Athus** die kamer per kamer gerenoveerd wordt: 50 liter per dag, compact genoeg voor een smalle trap." },
      { key: "ttk350", waarom: "Voor **een nieuwbouw in Halanzy of Aix-sur-Cloie** met verse chape en pleisterwerk: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "In **een smalle, diepe rijwoning** stuurt deze ventilator (4 500 m³/u) de droge lucht naar achteren, waar de droger zelf niet bij komt." },
      { key: "teddh30", waarom: "**Voor een kelder of gelijkvloers dat in de winter koud blijft**: eerst opwarmen boven 15 °C, dan drogen. Deze kachel vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Aubange: tot in de zuidoosthoek van het land",
      alinea:
        "Naar Aubange rijden we ongeveer tweeënhalf uur, via de E411 tot voorbij Aarlen. Het is een van onze langste ritten. U kiest bij de reservatie **een leverdatum**, en omdat het om Wallonië gaat, leveren we op afspraak. De technieker zet de toestellen op hun plaats en stelt ze in.",
    },
    afhalen: {
      kop: "Afhalen vanuit Aubange: kies liever levering",
      alinea:
        "Naar ons afhaalpunt in Aartselaar en terug bent u **ongeveer vijf uur onderweg**, zonder file. Voor één of twee drogers is dat zelden de moeite. Bij levering hoeft u bovendien geen zwaar toestel rechtop in uw wagen te krijgen.",
    },
    buren: ["messancy", "musson"],
    faq: [
      {
        q: "Leveren jullie ook in Frankrijk of het Groothertogdom vanuit Aubange?",
        a: "We leveren in heel Aubange, ook in Athus vlak bij het drielandenpunt. Ligt uw werf aan de Franse of Luxemburgse kant van de grens, neem dan eerst contact met ons op. Dan bekijken we samen wat mogelijk is.",
      },
      {
        q: "Hoe droog ik een oude rijwoning in Athus na een renovatie?",
        a: "Zet per verdieping een compacte droger, houd ramen en deuren dicht en laat eventueel een ventilator de lucht van voor naar achter sturen. Een kelder zonder vochtkering blijft koel en droogt trager. Daar helpt een bouwkachel naast de droger.",
      },
      {
        q: "Hoe plan ik een levering in Aubange?",
        a: "U reserveert online en kiest een leverdatum. Omdat de rit ongeveer tweeënhalf uur duurt, spreken we het uur van de levering met u af. Reserveer liefst op tijd, vooral als de vloerder al ingepland is.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Werkt u met een Franstalige aannemer of vloerder, dan helpt het als u vooraf doorgeeft wie op de werf aanspreekpunt is en wanneer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "martelange",
    title: "Bouwdroger huren Martelange, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Martelange? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Martelange",
    kicker: "Provincie Luxemburg · aan de Sûre en de N4",
    rit: { afstand: "circa 210 km", tijd: "ruim twee uur" },
    intro: [
      "Martelange is een kleine gemeente in het dal van **de Sûre**, die hier de grens met het Groothertogdom vormt. Wie over de **N4** naar het zuiden rijdt, kent de rij tankstations aan de Luxemburgse kant van de weg.",
      "Het dorp heeft een lange geschiedenis als **leisteendorp**. In de heuvels rond het dal werd leisteen gewonnen, en dat ziet u nog aan de daken en gevels van de oudere huizen. Vanuit Aartselaar zijn we er in ruim twee uur.",
    ],
    bouw: {
      kop: "Leisteen en natuursteen in een smal rivierdal",
      alineas: [
        "Veel oudere huizen staan **tegen de helling van het dal**, met muren in natuursteen en een kelder die half in de grond zit. Aan de bergkant is die kelder koud en vochtig. Na een renovatie met nieuw pleisterwerk wilt u weten welk vocht van de werken komt en welk uit de helling. Een vochtmeting maakt dat duidelijk.",
        "Langs de N4 en aan de rand van het dorp wordt ook verbouwd en nieuw gebouwd. In een rivierdal **blijft vochtige lucht lang hangen**, en de winters zijn koud. Houd de ramen dicht, laat een ventilator de lucht bewegen en zet er in de winter een bouwkachel bij.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koude kelder aan de bergkant**: deze adsorptiedroger blijft ook in de kou vocht opnemen en kan via slangen gericht drogen." },
      { key: "ttk170", waarom: "Voor **een kamer of badkamer in een oud stenen huis**: compact, 50 liter per dag, voor een volume tot ongeveer 250 m³." },
      { key: "teddh20", waarom: "Brengt **een onverwarmde verdieping** eerst boven 15 °C, zodat een condensdroger op gang komt. Deze kachel van 20 kW werkt op 400 V." },
      { key: "ttv4500", waarom: "Langs **een dikke natuurstenen muur** houdt deze ventilator de lucht in beweging, zodat de droger het vocht sneller opneemt." },
    ],
    levering: {
      kop: "Leveren in Martelange: via de E411 en de N4",
      alinea:
        "We rijden ruim twee uur, via Brussel en Namen naar de E411 en het laatste stuk over de N4. U legt bij de reservatie **een leverdatum** vast, en het uur bepalen we samen. Ligt de woning aan de steile kant van het dal, meld dat dan vooraf. Dan weet de technieker hoe hij de toestellen binnenbrengt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vier uur rijden voor één toestel",
      alinea:
        "Heen en terug naar ons afhaalpunt bent u **ruim vier uur onderweg**. Dat is een volle dag voor een toestel dat wij in één rit komen brengen en opstellen. Afhalen loont alleen als u toch in de buurt van Antwerpen bent.",
    },
    buren: ["fauvillers", "attert"],
    faq: [
      {
        q: "Martelange ligt op de grens. Leveren jullie aan beide kanten van de Sûre?",
        a: "We leveren in heel Martelange, aan de Belgische kant van de rivier. Gaat het om een adres aan de overkant, in het Groothertogdom, neem dan eerst contact met ons op. Dan bekijken we of en wanneer we kunnen leveren.",
      },
      {
        q: "Helpt een bouwdroger in een oud huis met leisteen en natuursteen?",
        a: "Voor bouwvocht na een renovatie wel: uit nieuw pleisterwerk, een nieuwe chape of verse mortel tussen de stenen. Een muur zonder vochtkering die tegen de helling staat, kan wel vocht blijven aanvoeren. Een vochtmeting toont welk van de twee u hebt.",
      },
      {
        q: "Hoe lang is de rit van Aartselaar naar Martelange?",
        a: "Reken op ruim twee uur, en langer in de spits rond Brussel of Namen. Daarom spreken we het uur van de levering met u af, zodat u niet de hele dag op de technieker hoeft te wachten.",
      },
      {
        q: "Mijn kelder blijft koud, ook in de zomer. Welke droger kies ik?",
        a: "Blijft de kelder het hele jaar onder ongeveer 15 °C, dan haalt een condensdroger er weinig uit. Een adsorptiedroger werkt daar wel. Kunt u de kelder verwarmen, dan kan ook een bouwkachel naast een condensdroger.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "messancy",
    title: "Bouwdroger huren Messancy, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Messancy? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Messancy",
    kicker: "Provincie Luxemburg · ten zuiden van Aarlen",
    rit: { afstand: "circa 235 km", tijd: "ruim twee uur" },
    intro: [
      "Messancy ligt **tussen Aarlen en Aubange**, in het zuiden van de provincie Luxemburg, met de grens met het Groothertogdom aan de oostkant. Bij de gemeente horen ook **Habergy, Hondelange, Sélange, Turpange en Wolkrange**.",
      "De gemeente is de voorbije decennia sterk gegroeid. Luxemburg-stad ligt dichtbij, en dat trekt gezinnen die over de grens werken. Rond de oude dorpskernen liggen daardoor **nieuwe verkavelingen**. Vanuit Aartselaar rijdt u er ruim twee uur over.",
    ],
    bouw: {
      kop: "Nieuwbouwwijken rond oude dorpsstraten",
      alineas: [
        "Het meeste werk in Messancy is **nieuwbouw**, met chape, pleisterwerk en vaak vloerverwarming. Het water zit dan vooral in de vloer. Met vloerverwarming moet de chape eerst droog genoeg zijn voor u ze mag opstoken. Een radiaalventilator die over de vloer blaast, versnelt het drogen.",
        "De **oudere dorpshuizen** zijn lang en diep, met het woongedeelte vooraan en een schuur erachter. Wie die schuur bij het huis trekt, moet een groot volume met nieuwe vloeren en oude muren drogen. Zet dan per zone een groot toestel en sluit de tussendeuren. Dat werkt beter dan één toestel in het midden.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling**: 70 liter per dag, voor een volume tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Blaast **over een verse chape boven vloerverwarming**, zodat de bovenlaag gelijkmatig droogt. Hij levert 2 250 m³/u en is uitgevoerd in IP55." },
      { key: "ttk650", waarom: "Voor **een dorpshuis waarvan de schuur woonruimte wordt**: veel nieuwe vloer in een groot volume, 110 liter per dag." },
      { key: "ttv4500", waarom: "In **een lang, diep dorpshuis** stuurt deze ventilator de droge lucht van het woongedeelte naar de verbouwde schuur." },
    ],
    levering: {
      kop: "Leveren in Messancy: over de E411, voorbij Aarlen",
      alinea:
        "Messancy ligt ruim twee uur rijden van Aartselaar, en het is een van de verste plaatsen waar we leveren. U kiest bij de reservatie **een leverdatum**, en we spreken het uur van de levering met u af. De technieker zet de toestellen op hun plaats en stelt ze in.",
    },
    afhalen: {
      kop: "Afhalen vanuit Messancy: een dag op de baan",
      alinea:
        "Naar Aartselaar en terug rijdt u **ruim vier uur**. Moet u toch in de buurt van Antwerpen zijn, dan kan het. Anders laat u beter leveren, vooral bij een nieuwbouw waar naast de droger ook een ventilator nodig is.",
    },
    buren: ["aarlen", "aubange", "musson"],
    faq: [
      {
        q: "Mag ik de vloerverwarming gebruiken om de chape sneller te drogen?",
        a: "Pas wanneer de chapeur of de fabrikant van het systeem dat toelaat, en dan volgens een opstookschema. Te vroeg of te snel opstoken kan de chape doen scheuren. Een droger met een ventilator over de vloer haalt intussen het vocht uit de lucht, zonder dat risico.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een nieuwbouw in Messancy?",
        a: "Voor een gewone gezinswoning volstaat meestal één middelgrote droger per verdieping, met de ramen dicht en een ventilator over de natste vloer. Bij een groot volume of een krappe opleverdatum kiest u beter een groter toestel. Met de calculator berekent u uw pakket.",
      },
      {
        q: "Komen jullie vanuit Antwerpen tot in Messancy?",
        a: "Ja. Het is een rit van ruim twee uur via de E411. U kiest bij de reservatie een leverdatum en we spreken het uur met u af. Het ophalen na de huurperiode plannen we op dezelfde manier.",
      },
      {
        q: "Hoe droog ik een schuur die bij het woonhuis getrokken wordt?",
        a: "Behandel de schuur als aparte droogzone, met een groot toestel en de tussendeur dicht. De muren van een schuur zijn vaak dik en koud, en de nieuwe vloer bevat veel water. Een ventilator die laag over de vloer blaast, versnelt het drogen van de chape.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "habay",
    title: "Bouwdroger huren Habay, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Habay? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Habay",
    kicker: "Provincie Luxemburg · aan het woud van Anlier",
    rit: { afstand: "circa 215 km", tijd: "ruim twee uur" },
    intro: [
      "Habay ligt **aan de zuidrand van het woud van Anlier**, een groot bosgebied in de provincie Luxemburg. De gemeente telt zes dorpen: **Habay-la-Neuve, Habay-la-Vieille, Anlier, Hachy, Houdemont en Rulles**.",
      "De **E411** loopt vlak langs de gemeente. Daardoor wonen hier veel mensen die in Aarlen of het Groothertogdom werken, en rond de dorpen zijn nieuwe verkavelingen gegroeid. In de kernen staan nog de oude huizen in natuursteen. Wij zijn er vanuit Aartselaar in ruim twee uur.",
    ],
    bouw: {
      kop: "Verkavelingen aan de bosrand, oude huizen in de kern",
      alineas: [
        "Aan **de bosrand** is de lucht vochtiger en koeler dan in een stad. Een nieuwe woning met verse chape en pleisterwerk droogt daar niet vanzelf op tijd, en in het najaar nog minder. Houd de ramen dicht, zet een droger aan het werk en laat een ventilator over de vloer blazen. Laat het restvocht meten voor de vloerder begint.",
        "In de **oude dorpskernen** staan huizen in natuursteen, soms met een aangebouwde stal. Na een renovatie blijft het gelijkvloers er koud, met dikke muren. Een condensdroger werkt pas goed boven 15 °C, dus in de winter hoort er vaak **een bouwkachel** bij.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Habay-la-Neuve of Hachy**: 70 liter per dag, voor een volume tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Voor **de chape in een nieuwbouw aan de bosrand**: deze radiaalventilator blaast laag over de vloer, zodat ze gelijkmatig droogt." },
      { key: "teddh30", waarom: "Voor **een koud stenen huis in de winter**: deze kachel van 30 kW op 400 V brengt de ruimte boven 15 °C, zodat de droger goed werkt." },
      { key: "ttk170", waarom: "Voor **een badkamer of keuken** in een gerenoveerd dorpshuis: compact, 50 liter per dag, met de deur dicht." },
    ],
    levering: {
      kop: "Leveren in Habay: vlak naast de E411",
      alinea:
        "Habay ligt aan de E411, ruim twee uur rijden van ons magazijn. U kiest bij de reservatie **een leverdatum**, en omdat Habay in Wallonië ligt, leveren we op afspraak. Ligt de woning aan een bosweg of een nieuwe straat zonder verharding, meld dat dan. Zo kan de technieker de toestellen meteen op hun plek zetten.",
    },
    afhalen: {
      kop: "Afhalen vanuit Habay: ruim vier uur onderweg",
      alinea:
        "Heen en terug naar Aartselaar bent u **ruim vier uur onderweg**, en langer met file rond Brussel. Levering ligt meer voor de hand: de technieker brengt de toestellen, stelt ze in en haalt ze na de huurperiode weer op.",
    },
    buren: ["aarlen", "attert", "etalle", "leglise"],
    faq: [
      {
        q: "Droogt een nieuwbouw aan de rand van het woud trager?",
        a: "Vaak wel. Aan een bosrand is de lucht vochtiger en koeler, en door open ramen gaat dan weinig vocht naar buiten. Met de ramen dicht en een droger aan het werk speelt het weer buiten veel minder mee. Een ventilator over de chape helpt nog meer.",
      },
      {
        q: "Hoe bereikt de bestelwagen een woning aan een bosweg?",
        a: "Meestal zonder probleem. Meld het wel bij de reservatie als de laatste meters onverhard zijn of de oprit smal is. Dan weet de technieker vooraf waar hij kan parkeren en hoe hij de toestellen het laatste stuk binnenbrengt.",
      },
      {
        q: "Heb ik krachtstroom nodig voor een bouwkachel in Habay?",
        a: "Ja, onze elektrische bouwkachels van 20 en 30 kW werken op 400 V. De drogers en ventilatoren draaien op een gewoon stopcontact. Is er op de werf geen krachtstroom, meld dat dan bij de reservatie, zodat we de opstelling daarop afstemmen.",
      },
      {
        q: "Vanaf wanneer kan ik een levering in Habay plannen?",
        a: "U reserveert online en kiest een leverdatum. Het uur spreken we nadien met u af, omdat de rit lang is. Hoe vroeger u reserveert, hoe meer keuze u heeft in leverdata.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "etalle",
    title: "Bouwdroger huren Étalle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Étalle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Étalle",
    kicker: "Provincie Luxemburg · aan de bovenloop van de Semois",
    rit: { afstand: "circa 225 km", tijd: "ruim twee uur" },
    intro: [
      "Étalle ligt **aan de bovenloop van de Semois**, ten westen van Aarlen, in **de Gaume**, het zuidelijkste deel van de provincie Luxemburg. Bij de gemeente horen onder meer Buzenol, Chantemelle, Sainte-Marie-sur-Semois, Vance en Villers-sur-Semois. In Buzenol ligt de archeologische site van Montauban, met Gallo-Romeinse resten.",
      "Het is een landelijke streek, met **bossen** in het noorden en weiland in het dal. Gezinnen die in Aarlen of over de grens werken, bouwen hier nieuw of verbouwen een **oude hoeve** tot woning. Onze technieker rijdt er ruim twee uur over.",
    ],
    bouw: {
      kop: "Gaumse boerderijen en nieuwe woningen in het Semoisdal",
      alineas: [
        "Een **Gaumse boerderij** is lang en aaneengebouwd: woonhuis, stal en schuur onder één dak, met een grote poort en dikke muren in natuursteen. Wie de stal of schuur bij het huis trekt, moet een groot volume met een nieuwe vloer en oude muren drogen. Zet dan per zone een groot toestel en laat een ventilator de lucht langs de koude wanden bewegen.",
        "In de dorpen langs de Semois is de grond vaak **vochtig**. Een kelder of gelijkvloers zonder vochtkering blijft er koel. Krijgt die ruimte een woonfunctie, meet dan eerst welk vocht van de werken komt. Staat een vloeropbouw nat na waterschade, dan kan een adsorptiedroger via slangen droge lucht tot bij het water brengen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een boerderij waarvan de schuur woonruimte wordt**: 110 liter per dag, voor een volume tot ongeveer 600 m³." },
      { key: "ttv4500", waarom: "In **een lange, aaneengebouwde hoeve** brengt deze ventilator (4 500 m³/u) de lucht van het woonhuis tot achter in de schuur." },
      { key: "revolution", waarom: "Voor **een vochtige kelder of een natte vloeropbouw**: deze adsorptiedroger werkt ook in koude ruimtes en droogt gericht via slangen." },
      { key: "ttk350", waarom: "Voor **een nieuwbouwwoning in Vance of Villers-sur-Semois** met verse chape: 70 liter per dag, op 1,1 kW." },
    ],
    levering: {
      kop: "Leveren in Étalle: tot in de Gaume",
      alinea:
        "Étalle ligt ruim twee uur rijden van Aartselaar, via Namen en de E411. U kiest bij de reservatie **een leverdatum**, en het uur spreken we met u af. Ligt de hoeve aan een smalle dorpsweg of achter een poort, meld dat dan vooraf. De technieker weet dan waar hij kan laden en hoe hij de toestellen per zone opstelt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Étalle: alleen als u toch in Antwerpen bent",
      alinea:
        "Heen en terug naar Aartselaar bent u **ruim vier uur** onderweg. Dat loont alleen als u toch in de buurt van Antwerpen moet zijn. Voor een boerderij met een groot volume laat u beter leveren, dan stelt de technieker de toestellen per zone op.",
    },
    buren: ["habay", "tintigny", "saint-leger"],
    faq: [
      {
        q: "Hoeveel drogers heb ik nodig voor een Gaumse boerderij?",
        a: "Dat hangt af van het deel dat u verbouwt. Wordt alleen de schuur woonruimte, dan volstaat vaak één groot toestel met een ventilator. Is het hele gebouw in werken, zet dan per zone een droger en houd de tussendeuren dicht. Met de calculator berekent u het pakket.",
      },
      {
        q: "Wat doe ik met een kelder in het Semoisdal die vochtig blijft?",
        a: "Laat eerst meten. Gaat het om bouwvocht na werken, dan droogt een droger het weg, in een koude kelder liefst een adsorptiedroger. Komt het vocht met het grondwater of na elke regenperiode terug, pak dan eerst de oorzaak aan. Anders blijft u drogen.",
      },
      {
        q: "Kunnen jullie een natte vloer drogen zonder hem uit te breken?",
        a: "Soms wel. Na waterschade kan een adsorptiedroger via slangen droge lucht in de isolatielaag onder een zwevende chape blazen. Of dat lukt, hangt af van de opbouw en van hoe lang het water er al zit. Bel of mail ons eerst, dan bekijken we uw situatie.",
      },
      {
        q: "Hoe ver is Étalle voor jullie technieker?",
        a: "Het is een van onze langste ritten: ruim twee uur via de E411. Daarom spreken we het uur van de levering met u af, zodat u weet wanneer de technieker komt en hij de toestellen rustig kan plaatsen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "virton",
    title: "Bouwdroger huren Virton, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Virton? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Virton",
    kicker: "Provincie Luxemburg · hoofdplaats van de Gaume",
    rit: { afstand: "circa 245 km", tijd: "ongeveer tweeënhalf uur" },
    intro: [
      "Virton is **de hoofdplaats van de Gaume**, de zuidelijkste streek van België, tegen de Franse grens. De stad ligt in het dal van de Ton. Ook **Ethe, Bleid, Latour, Ruette en Saint-Mard** horen bij de gemeente.",
      "De Gaume heeft een **milder klimaat** dan de Ardennen en een kalkrijke bodem. De dorpen zijn in **Lotharingse stijl** gebouwd: de huizen staan met de zijmuren tegen elkaar, met woning, stal en schuur onder één lang dak. Vanuit Aartselaar rijden we er ongeveer tweeënhalf uur over. Daarom plannen we elke levering vooraf met u in.",
    ],
    bouw: {
      kop: "Lotharingse huizen met een diepe plattegrond",
      alineas: [
        "Een Gaumees huis is **smal aan de straat en diep**. De kamers liggen achter elkaar, en de middelste krijgen weinig daglicht en weinig verse lucht. Na nieuw pleisterwerk blijft het vocht daar het langst hangen. Zet de droger in die middelste ruimte en laat **een ventilator de lucht naar voor en achter** bewegen. Dat werkt beter dan twee toestellen tegen de gevels.",
        "De muren zijn meestal dikke kalk- of zandsteen zonder vochtkering. Trekt u de oude stal of schuur bij de woning, dan komt er een nieuwe vloerplaat met chape op een ondergrond die altijd vochtig was. Laat daarom meten of het vocht in de muur **bouwvocht** is of **optrekkend vocht** uit de grond. Dat laatste lost een droger niet blijvend op.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een diep rijhuis in de kern van Virton**: 70 liter per dag en een bereik tot ongeveer 400 m³. Genoeg voor een gelijkvloers dat van voor tot achter nieuw gepleisterd is." },
      { key: "ttv4500", waarom: "In een Lotharingse plattegrond stroomt de lucht niet vanzelf van de straat naar de tuin. **Deze ventilator verplaatst 4 500 m³ lucht per uur** door de middelste kamers, waar het vocht anders blijft staan." },
      { key: "radiaal2250", waarom: "Voor **de nieuwe chape in een omgebouwde stal**. De radiaalventilator blaast de vochtige luchtlaag vlak over de vloer weg, ook onder de trap en in de hoeken." },
      { key: "teddh20", waarom: "Een schuur die woning wordt, is in de winter **een koud volume met dikke stenen muren**. Deze kachel van 20 kW brengt de ruimte boven 15 °C. Ze vraagt een aansluiting op 400 V krachtstroom." },
    ],
    levering: {
      kop: "Leveren in Virton: een lange rit, vooraf gepland",
      alinea:
        "We rijden vanuit Aartselaar **over de ring rond Brussel en de E411** naar het zuiden van de provincie, ongeveer 245 km of tweeënhalf uur. U kiest bij de reservatie een leverdatum. Omdat levering in Wallonië **op afspraak** gebeurt, spreken we het uur vooraf met u af. De technieker plaatst de toestellen per droogzone en legt uit welke deuren dicht moeten blijven.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Virton zelden zinvol",
      alinea:
        "Een los toestel afhalen kan, maar vanuit Virton bent u **ongeveer vijf uur onderweg**, heen en terug. Bij het terugbrengen rijdt u die rit opnieuw. Een bouwdroger moet bovendien rechtop vervoerd worden. Bij een droogpakket zijn **levering, plaatsing en ophaling inbegrepen**.",
    },
    buren: ["meix-devant-virton", "rouvroy", "musson", "saint-leger"],
    faq: [
      {
        q: "Leveren jullie tot in Virton vanuit Aartselaar?",
        a: "Ja. Virton ligt in onze leverzone, ongeveer 245 km of tweeënhalf uur rijden via Brussel en de E411. U kiest bij de reservatie een leverdatum, en omdat we in Wallonië op afspraak leveren, spreken we het uur vooraf met u af.",
      },
      {
        q: "Hoe droog ik de middelste kamer van een diep Lotharings huis?",
        a: "Zet de droger in die middelste kamer zelf en laat een ventilator de lucht naar de voor- en achterkamer bewegen. Houd buitendeuren en ramen dicht. Zonder luchtbeweging blijft het vocht tegen de muren hangen, hoe groot het toestel ook is.",
      },
      {
        q: "Helpt een bouwdroger tegen optrekkend vocht in een oude kalksteenmuur?",
        a: "Niet blijvend. Een droger haalt het bouwvocht uit nieuw pleisterwerk en een verse chape. Water dat uit de grond optrekt door een muur zonder vochtkering, komt na het drogen terug. Een vochtmeting toont welk van de twee u in huis heeft.",
      },
      {
        q: "Ik heb vragen in het Frans. Kan ik jullie contacteren?",
        a: "Ja. Vragen in het Frans? Mail of bel ons gerust. Uw reservatie maakt u via onze website, met het werfadres, de gewenste leverdatum en de ruimtes die gedroogd moeten worden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chiny",
    title: "Bouwdroger huren Chiny, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Chiny? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Chiny",
    kicker: "Provincie Luxemburg · in een lus van de Semois",
    rit: { afstand: "circa 215 km", tijd: "ruim twee uur" },
    intro: [
      "Chiny ligt **in een lus van de Semois**, waar de Gaume overgaat in de Ardennen. Het dorp is bekend van **de boottocht over de Semois** naar Lacuisine. Ten noorden begint het bos van Chiny.",
      "Ook **Jamoigne, Izel, Les Bulles, Termes en Suxy** horen bij de gemeente. Rond Jamoigne en Izel ziet u de kalkrijke bodem en de dorpen van de Gaume. Richting Suxy wordt het landschap **bosrijker en ruwer**. Vanuit Aartselaar rijden we ruim twee uur tot bij u.",
    ],
    bouw: {
      kop: "Huizen laag in het rivierdal en tweede verblijven",
      alineas: [
        "Langs de Semois staan **oude stenen huizen laag in het dal**. In voor- en najaar hangt er vaak mist boven de rivier en is de buitenlucht vochtig. Een kelder of gelijkvloers vlak bij het water droogt daardoor traag. Houd daarom **ramen en deuren dicht** zolang de droger draait, ook al lijkt verluchten logisch.",
        "Veel huizen in de streek zijn **tweede verblijven** die buiten het seizoen leeg staan. Laat u zo'n huis in de winter opknappen, dan droogt u **een koud gebouw**. Pleister en chape geven in de kou weinig vocht af. Een bouwkachel naast de droger brengt de ruimte eerst boven 15 °C.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een vakantiewoning die kamer per kamer opgeknapt wordt**: compact, 50 liter per dag voor ruimtes tot 250 m³ en zuinig op een gewoon stopcontact." },
      { key: "teddh30", waarom: "Een huis dat de hele winter leeg stond, is koud tot in de muren. **Deze kachel van 30 kW** brengt een groot volume op temperatuur. Ze vraagt 400 V, meld dus vooraf of die aansluiting er is." },
      { key: "revolution", waarom: "Voor **de kelder van een huis vlak bij de Semois**. De adsorptiedroger neemt ook in een koude ruimte vocht op en kan via slangen gericht drogen." },
      { key: "ttk350", waarom: "Bij een volledige renovatie in Jamoigne of Izel droogt dit toestel **een gelijkvloers met nieuwe chape en pleister** in één keer: 70 liter per dag, tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Chiny: via de E411 en Neufchâteau",
      alinea:
        "De rit vanuit Aartselaar loopt **over Brussel, Namen en de E411** en daarna over de gewestwegen naar de Semois: ongeveer 215 km, ruim twee uur. De leverdatum legt u vast bij de reservatie, en het uur spreken we **op afspraak** met u af. Ligt het huis aan een smalle straat of op een helling, meld dat dan vooraf. Zo weet de technieker hoe hij de toestellen binnenbrengt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Chiny kost u een volle dag",
      alinea:
        "Naar ons afhaalpunt in Aartselaar en terug is **ruim vier uur rijden**, en bij het terugbrengen nog eens. Voor een vakantiehuis dat u op afstand laat renoveren, is dat zelden haalbaar. Bij een droogpakket zijn **levering, plaatsing en ophaling inbegrepen**.",
    },
    buren: ["florenville", "tintigny", "herbeumont", "neufchateau", "leglise"],
    faq: [
      {
        q: "Ik woon zelf niet in Chiny. Kan de levering in mijn vakantiehuis zonder mij?",
        a: "Dat kan, als iemand ter plaatse de deur opent, bijvoorbeeld uw aannemer of een buur, en de stroom aanstaat. Geef bij de reservatie door wie er zal zijn en hoe we die persoon bereiken. De technieker legt die persoon uit hoe de toestellen werken.",
      },
      {
        q: "Moet ik mijn huis aan de Semois verluchten terwijl de droger werkt?",
        a: "Nee. Met open ramen haalt de droger vocht uit de buitenlucht, en die is in het dal van de Semois vaak zelf vochtig. Houd ramen en buitendeuren dicht. Verlucht hooguit kort als de technieker dat bij de plaatsing aanraadt.",
      },
      {
        q: "Werkt een bouwdroger in een huis dat de hele winter onverwarmd stond?",
        a: "Traag, zolang de muren koud zijn. Een condensdroger heeft boven 15 °C nodig om goed te werken. In een onverwarmd huis zetten we daarom een bouwkachel bij. In een koude kelder blijft een adsorptiedroger de betere keuze.",
      },
      {
        q: "Hoe lang zijn jullie onderweg naar Chiny?",
        a: "Ruim twee uur voor ongeveer 215 km, en meer als het rond Brussel vaststaat. De datum kiest u zelf bij de reservatie. Omdat we in Wallonië op afspraak leveren, laten we u vooraf weten wanneer de technieker aankomt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "florenville",
    title: "Bouwdroger huren Florenville, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Florenville? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Florenville",
    kicker: "Provincie Luxemburg · boven de Semois, bij Orval",
    rit: { afstand: "circa 220 km", tijd: "ruim twee uur" },
    intro: [
      "Florenville ligt **op een hoogte boven de Semois**, met uitzicht over de vallei. Beneden aan de rivier liggen Chassepierre en Lacuisine. In het zuiden, tegen de Franse grens, ligt **Villers-devant-Orval** met de abdij van Orval, bekend van haar trappistenbier en kaas.",
      "Ook **Muno, Fontenoille en Sainte-Cécile** horen bij de gemeente. Het zijn dorpen in een bosrijke strook waar de Gaume en de Ardennen elkaar raken. Vanuit ons magazijn in Aartselaar rijden we **ruim twee uur** naar Florenville.",
    ],
    bouw: {
      kop: "Dorpen aan de rivier en huizen op de helling",
      alineas: [
        "In Chassepierre en Lacuisine staan de huizen **dicht bij de Semois**. De oudste hebben een kelder of een gelijkvloers zonder vochtkering. Na een renovatie droogt zo'n huis in twee lagen: het nieuwe pleisterwerk geeft snel vocht af, de dikke stenen muur erachter **traag en wekenlang**. Een vochtmeting maakt dat verschil zichtbaar.",
        "Op de helling naar het plateau ligt de grond vaak **tegen de achtergevel**. Een kamer aan die kant heeft aarde tegen de muur en wordt na een natte periode koud en vochtig. Richt u daar een badkamer of slaapkamer in, zet de droger dan in die kamer zelf en **een ventilator tegen de muur aan de bergkant**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een stenen huis aan de Semois dat volledig gerenoveerd wordt**: 70 liter per dag, tot ongeveer 400 m³. Genoeg voor een gelijkvloers met nieuw pleisterwerk en een verse chape." },
      { key: "ttv4500", waarom: "Tegen **de koude muur aan de hellingkant** haalt deze ventilator de verzadigde luchtlaag weg. Zo krijgt de droger vat op het vocht in die muur." },
      { key: "revolution", waarom: "Voor een kelder of kruipruimte vlak bij de rivier. **De adsorptiedroger werkt ook in de kou** en droogt via slangen tot onder een vloer." },
      { key: "ttk170", waarom: "Voor **één kamer op de bovenverdieping** of een badkamer in een vakantiewoning: compact, tot 250 m³ en zuinig op een gewoon stopcontact." },
    ],
    levering: {
      kop: "Leveren in Florenville: ver rijden, goed afgesproken",
      alinea:
        "Florenville ligt **ongeveer 220 km** van Aartselaar, via de ring rond Brussel, de E411 en de gewestweg vanuit Neufchâteau. U kiest bij het boeken een leverdatum; het uur van levering spreken we in Wallonië **op afspraak** af. Leidt een steile of smalle straat naar uw huis in Chassepierre of Lacuisine, meld dat dan vooraf.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: van de Semois naar de A12",
      alinea:
        "Een los toestel afhalen betekent **ruim vier uur rijden heen en terug**, en bij het terugbrengen nog eens. Vanuit Florenville loont dat zelden. Kiest u een droogpakket, dan zijn **levering, plaatsing en ophaling inbegrepen**.",
    },
    buren: ["chiny", "herbeumont", "bouillon", "meix-devant-virton"],
    faq: [
      {
        q: "Leveren jullie ook in Villers-devant-Orval, vlak bij de Franse grens?",
        a: "Ja, Villers-devant-Orval hoort bij Florenville en ligt in onze leverzone. Geef bij de reservatie het volledige adres op en vermeld hoe de werf bereikbaar is. Het uur van levering spreken we vooraf met u af.",
      },
      {
        q: "Mijn huis ligt aan de Semois. Hoe lang moet de droger blijven staan?",
        a: "Dat hangt af van wat er nat is. Nieuw pleisterwerk droogt sneller dan een dikke stenen muur zonder vochtkering, die zijn water veel trager afgeeft. Een vochtmeting vertelt u wanneer het droog genoeg is, niet de kalender.",
      },
      {
        q: "Wat doe ik met een kamer waar de helling tegen de achtermuur ligt?",
        a: "Laat eerst meten of het vocht van de renovatie komt of van de grond tegen de muur. Bouwvocht droogt u met een droger en een ventilator tegen die muur. Komt het water na elke regenbui terug, dan is een droger geen blijvende oplossing.",
      },
      {
        q: "Hoe ver is Florenville van jullie magazijn?",
        a: "Ongeveer 220 km, of ruim twee uur rijden buiten de spits. Het is een van onze verste ritten. Bij een droogpakket zijn levering en ophaling inbegrepen, en u kiest zelf de leverdatum.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "meix-devant-virton",
    title: "Bouwdroger huren Meix-devant-Virton, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Meix-devant-Virton? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Meix-devant-Virton",
    kicker: "Provincie Luxemburg · landelijke Gaume tegen Frankrijk",
    rit: { afstand: "circa 250 km", tijd: "bijna drie uur" },
    intro: [
      "Meix-devant-Virton is **een landelijke gemeente in de Gaume**, tussen Virton, Florenville en de Franse grens. Naast Meix zelf horen **Gérouville, Sommethonne, Robelmont en Villers-la-Loue** erbij. Het zijn kleine dorpen tussen weiden en bossen.",
      "Typisch voor de streek zijn **de lange boerderijen** met woonhuis, stal en schuur naast elkaar onder één dak. Veel van die gebouwen worden verbouwd tot woning of vakantieverblijf. Vanuit Aartselaar rijden we er **bijna drie uur** over, dus we plannen elke levering vooraf met u.",
    ],
    bouw: {
      kop: "Een stal of schuur die woning wordt",
      alineas: [
        "Trekt u een oude **stal of schuur bij het woonhuis**, dan bouwt u in feite een nieuw huis binnen oude muren. Er komen een geïsoleerde vloerplaat, een chape, nieuwe binnenmuren en veel pleisterwerk bij. Al dat water moet eruit voor de vloerder komt. Door de hoge nok is het volume bovendien **groter dan de vloeroppervlakte doet vermoeden**.",
        "De buitenmuren zijn **dik en van natuursteen**. Ze blijven koud en geven hun vocht traag af. Een droger alleen krijgt daar weinig vat op. **Een ventilator langs de muren** en in het koude seizoen een bouwkachel maken het verschil. Geef de afmetingen van de ruimte door, zodat we het juiste pakket voorzien.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur die volledig woning wordt**: 110 liter per dag en een bereik tot 600 m³, voor het grote volume onder een hoge nok." },
      { key: "radiaal2250", waarom: "Een dikke chape in een vroegere stal droogt van boven. **Deze radiaalventilator blaast vlak over de vloer** en houdt de droging op gang tot in de hoeken." },
      { key: "teddh30", waarom: "Een onverwarmde schuur met stenen muren komt in de winter **niet vanzelf boven 15 °C**. Deze kachel van 30 kW doet dat wel. Ze vraagt 400 V, een aansluiting die op een boerderij vaak aanwezig is." },
      { key: "ttv4500", waarom: "Langs **de lange, koude buitenmuren** van een Lotharingse boerderij houdt deze ventilator de lucht in beweging. Zo blijft het vocht niet tegen de steen hangen." },
    ],
    levering: {
      kop: "Leveren in Meix-devant-Virton: bijna drie uur, één goede afspraak",
      alinea:
        "De rit vanuit Aartselaar is **ongeveer 250 km**, over Brussel en de E411 en het laatste stuk door de Gaume. U kiest bij de reservatie een leverdatum en we spreken het uur **op afspraak** met u af. Zorg dat er stroom is en dat iemand de technieker ontvangt. Hij plaatst de toestellen per droogzone en legt uit hoe ze moeten draaien.",
    },
    afhalen: {
      kop: "Zelf afhalen? Vanuit de Gaume een lange dag",
      alinea:
        "Naar Aartselaar en terug is **bijna zes uur rijden**, en bij het terugbrengen nog eens. Voor een grote droger heeft u bovendien een bestelwagen nodig. Bij een droogpakket zijn **levering, plaatsing en ophaling inbegrepen**, en staan de toestellen meteen op de juiste plek.",
    },
    buren: ["virton", "florenville", "chiny"],
    faq: [
      {
        q: "Hoeveel toestellen heb ik nodig voor een omgebouwde schuur?",
        a: "Dat hangt af van het volume onder het dak, niet alleen van de vloeroppervlakte. Een schuur met een hoge nok telt al snel meer kubieke meter dan een gewone woning. Geef de afmetingen door bij de reservatie, dan stemmen we het pakket daarop af.",
      },
      {
        q: "Is er krachtstroom nodig voor de bouwkachel in mijn boerderij?",
        a: "Ja, onze elektrische bouwkachels vragen 400 V. Op een oude boerderij is die aansluiting er vaak nog, maar niet altijd. Kijk het na in de meterkast of vraag het aan uw elektricien, en meld het bij de reservatie als ze ontbreekt.",
      },
      {
        q: "Wanneer kan de vloerder op een chape in een vroegere stal?",
        a: "Pas als een vochtmeting aantoont dat de chape droog genoeg is voor de gekozen vloerbedekking. Een dikke chape op een koude ondergrond doet daar langer over dan in een nieuwbouw. Uw vloerder bepaalt welke waarde hij nodig heeft.",
      },
      {
        q: "Komen jullie ook tot in Gérouville of Sommethonne?",
        a: "Ja. Alle dorpen van Meix-devant-Virton liggen in onze leverzone, al rijden we er bijna drie uur over. Omdat we in Wallonië op afspraak leveren, spreken we het uur vooraf af. Zo hoeft u niet de hele dag te wachten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "musson",
    title: "Bouwdroger huren Musson, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Musson? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Musson",
    kicker: "Provincie Luxemburg · zuidelijke Gaume aan de grens",
    rit: { afstand: "circa 250 km", tijd: "bijna drie uur" },
    intro: [
      "Musson ligt **in het zuiden van de provincie Luxemburg**, tussen Virton en Aubange, met de Franse grens aan de zuidkant. Naast Musson zelf horen **Mussy-la-Ville, Baranzy, Signeulx en Willancourt** bij de gemeente.",
      "Het zijn **Gaumese straatdorpen**: de huizen staan langs de straat tegen elkaar en lopen achteraan uit in tuinen en weiden. Vanuit Aartselaar rijden we bijna drie uur naar Musson. U kiest een leverdatum, en het uur spreken we vooraf met u af.",
    ],
    bouw: {
      kop: "Rijen huizen langs de straat, elk met een eigen kelder",
      alineas: [
        "In een Gaumees straatdorp deelt elk huis **zijn zijmuren met de buren**. Dat houdt warmte vast, maar de woning heeft daardoor **maar twee gevels** om te verluchten. Na een renovatie blijft het vocht langer binnen, vooral in de middelste kamers. Een droger met een ventilator die de lucht door het huis beweegt, werkt daar beter dan open ramen.",
        "Onder veel huizen ligt **een kelder in natuursteen**, koel en vaak wat vochtig. Maakt u er een wasruimte of bergplaats met een nieuwe vloer van, dan droogt u een koude ruimte. Onder 15 °C haalt een condensdroger weinig rendement. In zo'n kelder doet **een adsorptiedroger** het beter.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een rijhuis dat verdieping per verdieping gerenoveerd wordt**: compact, 50 liter per dag en zuinig op een gewoon stopcontact." },
      { key: "ttv4500", waarom: "Een huis met gedeelde zijmuren heeft maar twee gevels. **Deze ventilator duwt de lucht door de middelste kamers**, waar het vocht anders blijft hangen." },
      { key: "revolution", waarom: "Voor **de kelder in natuursteen** onder het huis. De adsorptiedroger blijft vocht opnemen bij temperaturen waarbij een condensdroger weinig rendement haalt." },
      { key: "ttk350", waarom: "Voor een volledige renovatie met nieuwe chape op het gelijkvloers: **70 liter per dag**, genoeg voor een diep rijhuis tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Musson: helemaal zuidwaarts over de E411",
      alinea:
        "We rijden vanuit Aartselaar **over Brussel en de E411 tot bij Aarlen** en dan westwaarts naar Musson: ongeveer 250 km, bijna drie uur. Bij de reservatie kiest u een leverdatum. In Wallonië leveren we **op afspraak**, dus het uur leggen we samen vast. Ter plaatse zet de technieker de toestellen per droogzone en legt hij uit hoe ze draaien tot de ophaling.",
    },
    afhalen: {
      kop: "Afhalen vanuit Musson: bijna zes uur rijden",
      alinea:
        "Heen en terug naar ons afhaalpunt in Aartselaar kost u **een volle werkdag**, en bij het terugbrengen nog eens. Dat weegt zelden op tegen een droogpakket, waarin **levering, plaatsing en ophaling inbegrepen** zijn.",
    },
    buren: ["virton", "saint-leger", "aubange"],
    faq: [
      {
        q: "Ligt Musson in jullie leverzone?",
        a: "Ja. Musson en zijn dorpen liggen in de Belgische provincie Luxemburg, niet in het Groothertogdom, en vallen binnen onze leverzone. Hebt u een werf over de grens, neem dan eerst contact op om de mogelijkheden te bespreken.",
      },
      {
        q: "Waarom droogt mijn rijhuis in Mussy-la-Ville zo traag na het pleisteren?",
        a: "Een huis met gedeelde zijmuren kan alleen aan de voor- en achtergevel verluchten. De middelste kamers krijgen daardoor weinig luchtstroom. Een droger met een ventilator die de lucht van kamer naar kamer duwt, versnelt het drogen duidelijk.",
      },
      {
        q: "Welk toestel zet ik in een koude stenen kelder?",
        a: "Een adsorptiedroger. Een condensdroger verliest onder 15 °C veel rendement, en een kelder in natuursteen haalt die temperatuur zelden. De adsorptiedroger blijft ook in de kou vocht opnemen en kan via slangen gericht drogen.",
      },
      {
        q: "Hoeveel tijd zit er tussen Aartselaar en Musson?",
        a: "Ongeveer 250 km, of bijna drie uur rijden zonder file rond Brussel. Het is een van onze verste ritten. Daarom leggen we het uur van levering vooraf met u vast en niet op het laatste moment.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rouvroy",
    title: "Bouwdroger huren Rouvroy, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Rouvroy? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Rouvroy",
    kicker: "Provincie Luxemburg · het zuidelijkste dorp van België",
    rit: { afstand: "circa 255 km", tijd: "bijna drie uur" },
    intro: [
      "In de gemeente Rouvroy ligt **Torgny, het zuidelijkste dorp van België**. Het ligt op een zuidhelling tegen de Franse grens, met een zachter klimaat dan in de rest van het land en zelfs **wijngaarden**. Ook Lamorteau, Dampicourt en Harnoncourt horen bij de gemeente.",
      "De dorpen zijn gebouwd in **kalksteen**, met huizen die met de zijmuren tegen elkaar staan. Rouvroy hoort bij onze verste adressen: vanuit Aartselaar rijden we er **bijna drie uur** over. Daarom spreken we het uur van levering altijd vooraf met u af.",
    ],
    bouw: {
      kop: "Zachter klimaat, maar dezelfde dikke muren",
      alineas: [
        "Het milde klimaat helpt bij een renovatie. In voor- en najaar is het hier vaak iets warmer, en **een condensdroger werkt beter in een warme ruimte**. De huizen zijn wel oud, met dikke kalkstenen muren zonder vochtkering. Die geven hun water **traag** af, ook in de zuidelijkste hoek van het land.",
        "Veel huizen in Torgny en Lamorteau worden **opgeknapt tot woning of gastenverblijf**, met behoud van de oude gevel. Binnen komt er nieuw pleisterwerk op de oude steen en vaak een nieuwe vloer. Laat zowel de nieuwe laag als de muur erachter meten. **Een vochtmeting** vertelt u wanneer de schilder kan beginnen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een oud kalkstenen huis in Torgny dat volledig opnieuw gepleisterd wordt**: 70 liter per dag, tot ongeveer 400 m³ over een gelijkvloers en een verdieping." },
      { key: "ttk170", waarom: "Voor **een gastenkamer of badkamer** die apart afgewerkt wordt: compact en zuinig, voor ruimtes tot 250 m³." },
      { key: "ttv4500", waarom: "Tegen **een dikke kalkstenen muur met vers pleisterwerk** blaast deze ventilator de vochtige luchtlaag weg. Zo valt de droging aan het oppervlak niet stil." },
      { key: "radiaal2250", waarom: "Komt er **een nieuwe vloer** in het oude huis, dan houdt deze radiaalventilator de luchtstroom vlak over de chape, ook onder een trap of in een nis." },
    ],
    levering: {
      kop: "Leveren in Rouvroy: de verste rit, vooraf afgesproken",
      alinea:
        "Vanuit Aartselaar rijden we **over Brussel en de E411 tot in het zuiden van de Gaume**: ongeveer 255 km, bijna drie uur. Bij de reservatie kiest u zelf de leverdatum. Levering in Wallonië gebeurt **op afspraak**, zodat u vooraf weet wanneer de technieker komt. Ter plaatse zet hij de toestellen per droogzone en toont hij hoe u ze bedient.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Torgny niet aan te raden",
      alinea:
        "Een los toestel afhalen betekent **bijna zes uur rijden** heen en terug, en dat twee keer. Een bouwdroger moet bovendien rechtop mee. Bij een droogpakket zijn **levering, plaatsing en ophaling inbegrepen**.",
    },
    buren: ["virton", "meix-devant-virton"],
    faq: [
      {
        q: "Leveren jullie tot in Torgny, het zuidelijkste dorp van België?",
        a: "Ja. Torgny hoort bij de gemeente Rouvroy en ligt in onze leverzone, al is het een van de verste adressen die we bedienen. Reken op bijna drie uur rijden vanuit Aartselaar. Daarom spreken we het uur van levering vooraf met u af.",
      },
      {
        q: "Droogt een huis in Torgny sneller door het mildere klimaat?",
        a: "Een beetje. Een condensdroger werkt beter in een warmere ruimte, en daar helpt het zachte klimaat in voor- en najaar bij. Een dikke kalkstenen muur zonder vochtkering blijft wel traag drogen. In de winter is het ook hier koud genoeg voor een bouwkachel.",
      },
      {
        q: "Wanneer kan de schilder op nieuw pleisterwerk tegen een oude stenen muur?",
        a: "Als een vochtmeting aantoont dat de pleisterlaag droog genoeg is. Kijk ook naar de muur erachter. Is die nog nat, dan trekt het vocht later naar het oppervlak en kan een dampdichte verf loskomen.",
      },
      {
        q: "Hoe lang laat ik een droger staan in een gastenverblijf in Lamorteau?",
        a: "Dat hangt af van de dikte van het pleisterwerk, een eventuele chape en de temperatuur. Een oud huis dat lang leegstond, doet er meestal langer over. Laat meten voor u afwerkt, dan weet u of het verblijf klaar is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "saint-leger",
    title: "Bouwdroger huren Saint-Léger, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Saint-Léger? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Saint-Léger",
    kicker: "Provincie Luxemburg · tussen Virton en Aarlen",
    rit: { afstand: "circa 240 km", tijd: "ongeveer tweeënhalf uur" },
    intro: [
      "Saint-Léger ligt **tussen Virton en Aarlen**, in de Gaume. Naast de hoofdkern horen **Châtillon en Meix-le-Tige** bij de gemeente. Het landschap is glooiend, met weiden, bossen en dorpen die elk rond hun kerk liggen.",
      "Aarlen en de grens met het Groothertogdom liggen dichtbij, en veel inwoners werken over de grens. Naast de oude Lotharingse huizen verrijzen daardoor **nieuwe woningen**. Vanuit Aartselaar rijden we ongeveer tweeënhalf uur naar Saint-Léger.",
    ],
    bouw: {
      kop: "Nieuwbouw naast oude Gaumese huizen",
      alineas: [
        "In **een nieuwbouwwoning** gaat het om klassieke werfdroging. Chape en pleisterwerk brengen samen honderden liters water in huis, en de vloerder of schilder wil op een vaste datum beginnen. Daar werkt een groot toestel per verdieping, met **een ventilator laag over de chape**.",
        "In de oude dorpskernen staan **Lotharingse huizen in kalksteen**, vaak met een kelder onder een deel van het huis. Een renovatie daar vraagt een andere aanpak: minder volume, maar **koude, dikke muren** die traag drogen. Meld bij de reservatie welke kamers koud of erg nat zijn, dan stemmen we het pakket daarop af.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwbouw met chape en pleister op twee verdiepingen**: 110 liter per dag en een bereik tot 600 m³, voor een opleverdatum die vastligt." },
      { key: "radiaal2250", waarom: "Een verse chape droogt van boven. **Deze radiaalventilator blaast vlak over de vloer** en houdt de droging gelijkmatig tot in de hoeken." },
      { key: "ttk350", waarom: "Voor **de renovatie van een oud huis in Châtillon of Meix-le-Tige**: 70 liter per dag, ruim genoeg voor een gelijkvloers met nieuw pleisterwerk." },
      { key: "teddh20", waarom: "Op een winterwerf in de Gaume zakt de temperatuur 's nachts onder 15 °C. **Deze kachel van 20 kW houdt de ruimte warm**. Ze vraagt 400 V, op een werf meestal aanwezig." },
    ],
    levering: {
      kop: "Leveren in Saint-Léger: via de E411 richting Aarlen",
      alinea:
        "Vanuit Aartselaar rijden we **over Brussel en de E411 tot bij Aarlen** en het laatste stuk door de Gaume: ongeveer 240 km, tweeënhalf uur. U kiest een leverdatum, en het uur spreken we **op afspraak** af. Zeg op een nieuwbouwwerf wie de technieker ontvangt, zodat de toestellen meteen op de juiste verdieping staan.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vijf uur heen en terug",
      alinea:
        "Een los toestel afhalen vanuit Saint-Léger betekent **ongeveer vijf uur in de wagen**, en dat opnieuw bij het terugbrengen. Voor meerdere toestellen heeft u bovendien een bestelwagen nodig. Bij een droogpakket zijn **levering, plaatsing en ophaling inbegrepen**.",
    },
    buren: ["virton", "musson", "etalle", "aarlen"],
    faq: [
      {
        q: "Mijn vloerder wil op een vaste datum leggen. Halen we dat in Saint-Léger?",
        a: "Dat hangt af van de dikte van de chape, de temperatuur en de tijd die er is. Geef de opleverdatum op bij de reservatie, dan stemmen we het pakket daarop af. Laat de chape meten voor de vloerder begint, zodat hij een cijfer heeft in plaats van een schatting.",
      },
      {
        q: "Leveren jullie ook over de grens in het Groothertogdom, vlak bij Saint-Léger?",
        a: "Saint-Léger, Châtillon en Meix-le-Tige liggen in onze leverzone. We leveren ook in het zuiden van Nederland. Voor een werf in het Groothertogdom neemt u best eerst contact op, dan bekijken we wat mogelijk is.",
      },
      {
        q: "Hoeveel toestellen zet ik in een nieuwbouw met twee verdiepingen?",
        a: "Meestal één grote droger per verdieping, met een ventilator boven de verse chape. Het volume en de hoeveelheid chape bepalen het exacte pakket. De calculator op onze website rekent het vooraf voor u uit.",
      },
      {
        q: "Werkt een droger in een oude Lotharingse woning anders dan in een nieuwbouw?",
        a: "Ja. In een nieuwbouw zit het water vooral in de verse chape en het pleisterwerk. In een oud kalkstenen huis komt daar een koude, dikke muur bij die traag afgeeft. Daar helpen een ventilator tegen de muur en, in de winter, een kachel.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tintigny",
    title: "Bouwdroger huren Tintigny, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tintigny? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tintigny",
    kicker: "Provincie Luxemburg · in de bovenloop van de Semois",
    rit: { afstand: "circa 225 km", tijd: "ruim twee uur" },
    intro: [
      "Tintigny ligt **in de Semoisvallei**, tussen Étalle en Chiny. De rivier loopt hier breed en rustig door de weiden van de Gaume. Ook **Bellefontaine, Rossignol en Saint-Vincent** horen bij de gemeente, met uitgestrekte bossen ten noorden.",
      "De dorpen zijn **typisch Gaumees**. Huizen in kalk- en zandsteen staan langs de straat aan elkaar, vaak met **een breed voorplein** tussen gevel en weg. Vanuit Aartselaar rijden we ruim twee uur naar Tintigny, en daar houden we bij de planning rekening mee.",
    ],
    bouw: {
      kop: "Huizen in een brede vallei met weiden",
      alineas: [
        "In een vlakke, brede riviervallei staat **het grondwater vaak hoog**, vooral na een natte winter. Oude huizen hebben er een gelijkvloers zonder vochtkering en soms een kelder die in het voorjaar vochtig wordt. Na een renovatie moet u dan weten **of het vocht van de werken komt of van onderen**.",
        "Op de flanken van de vallei, richting Rossignol en Bellefontaine, staan **nieuwere woningen en verbouwde boerderijen**. Daar gaat het meestal om **bouwvocht uit chape en pleisterwerk**. Dat droogt u met een groot toestel per verdieping en een ventilator laag over de vloer.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een huis aan de Semois dat na een renovatie opnieuw gepleisterd is**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een kelder die in het voorjaar vochtig wordt**. De adsorptiedroger werkt ook in een koude ruimte en droogt via slangen tot onder een vloer." },
      { key: "radiaal2250", waarom: "Bij **een nieuwe chape in een verbouwde boerderij in Rossignol of Bellefontaine** houdt deze ventilator de luchtstroom vlak over de vloer, waar het vocht vrijkomt." },
      { key: "teddh30", waarom: "Een groot onverwarmd volume in een verbouwde hoeve komt in de winter **niet vanzelf boven 15 °C**. Deze kachel van 30 kW doet dat wel. Ze vraagt 400 V krachtstroom." },
    ],
    levering: {
      kop: "Leveren in Tintigny: over de E411 tot in de Semoisvallei",
      alinea:
        "De rit vanuit Aartselaar loopt **over Brussel en de E411** naar het zuiden van de provincie en dan de vallei in: ongeveer 225 km, ruim twee uur. U kiest bij de reservatie een leverdatum, en het uur spreken we **op afspraak** af. Ligt de werf achter een voorplein of op een erf, zeg dan waar de bestelwagen kan staan.",
    },
    afhalen: {
      kop: "Afhalen vanuit Tintigny: reken op een hele dag",
      alinea:
        "Naar Aartselaar en terug bent u **ruim vier uur onderweg**, en bij het terugbrengen nog eens. Voor een bouwkachel of meerdere drogers heeft u bovendien een bestelwagen nodig. Bij een droogpakket zijn **levering, plaatsing en ophaling inbegrepen**.",
    },
    buren: ["chiny", "leglise", "habay", "etalle"],
    faq: [
      {
        q: "Mijn gelijkvloers in Tintigny blijft vochtig na de renovatie. Is dat bouwvocht?",
        a: "Dat kan, maar in een brede riviervallei staat het grondwater soms hoog en trekt vocht ook van onderen op. Laat meten bij de start en na enkele weken drogen. Daalt de waarde niet, dan zit de oorzaak in de vloer en niet in de werken.",
      },
      {
        q: "Welke droger kies ik voor een verbouwde boerderij in Rossignol?",
        a: "Voor een groot volume met een nieuwe chape meestal een grote condensdroger per verdieping, met een radiaalventilator boven de vloer. Staat de boerderij in de winter onverwarmd, dan komt er een bouwkachel bij. Geef de afmetingen door, dan stellen we het pakket samen.",
      },
      {
        q: "Waar parkeert de bestelwagen als mijn huis achter een breed voorplein ligt?",
        a: "Meestal op dat voorplein of aan de rand ervan, zolang de weg vrij blijft. Meld bij de reservatie als het plein onverhard of drassig is. Dan weet de technieker vooraf dat hij de toestellen het laatste stuk moet dragen.",
      },
      {
        q: "Is Tintigny niet te ver voor een bouwdrogerverhuur uit Aartselaar?",
        a: "Het is ver, ongeveer 225 km en ruim twee uur rijden, maar Tintigny ligt in onze leverzone. Bij een droogpakket zijn levering en ophaling inbegrepen. We spreken het uur vooraf af, zodat de technieker niet voor een gesloten deur staat.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
