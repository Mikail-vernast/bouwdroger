import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "namen-stad",
    title: "Bouwdroger huren Namen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Namen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Namen",
    kicker: "Provincie Namen · de stad aan Samber en Maas",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Namen, in het Frans **Namur**, ligt waar **de Samber in de Maas uitmondt**. Boven die samenvloeiing staat de citadel op de rotsflank. Aan de voet ervan, op de Grognon, zetelt het Waals Parlement. Namen is de hoofdstad van Wallonië en de hoofdplaats van de gelijknamige provincie.",
      "Deze pagina gaat over **de stad zelf**: het oude centrum tussen de twee rivieren, **Jambes** aan de overkant van de Maas en wijken en deelgemeenten als Salzinnes, Bouge, Saint-Servais, Wépion en Malonne. Vanuit Aartselaar bent u met de bestelwagen ongeveer een uur onderweg. Voor de rest van de provincie Namen hebben we aparte pagina's.",
    ],
    bouw: {
      kop: "Stadswoningen bij de rivier en huizen tegen de rots",
      alineas: [
        "**Het oude centrum** bestaat uit smalle stadswoningen en herenhuizen in baksteen en blauwe hardsteen, vaak met **een gewelfde kelder**. Die kelders liggen dicht bij het peil van Samber en Maas. Staat de rivier hoog, dan stijgt ook het grondwater onder de oevers. Na zo'n periode, of na een renovatie met nieuw pleisterwerk, blijven kelder en gelijkvloers lang nat.",
        "**Langs de Maas richting Wépion en aan de voet van de citadel** staan huizen tegen de helling. Daar komt vocht niet alleen van onderen, maar ook **van de bergkant** door de achtermuur. De technieker doet bij de plaatsing een vochtmeting. Zo weet u of het om bouwvocht gaat, dat een droger wegwerkt, of om water uit de helling.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een gewelfde kelder die bij hoog water nat werd**: deze droger haalt 110 liter per dag uit de lucht en is geschikt tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Onder een herenhuis heeft de kelder hoeken waar de lucht stilstaat. **Deze radiaalventilator blaast gericht over de vloer** en tot in die hoeken." },
      { key: "ttk170", waarom: "**Voor een appartement of een bovenverdieping in het centrum**: een compacte droger van 50 liter per dag die op een standaard stopcontact werkt." },
      { key: "teddh30", waarom: "Een kelder tegen de rotsflank blijft ook in de zomer koel. **Onder 15 °C verliest een condensdroger rendement.** Deze kachel van 30 kW vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Namen: over de E411 tot aan de deur",
      alinea:
        "Vanuit Aartselaar is Namen **ongeveer een uur rijden**, via de ring rond Brussel en de E411. U kiest bij de reservatie een leverdatum; in Wallonië leveren we **op afspraak**. In het oude centrum zijn de straten smal en is parkeren beperkt. Meld vooraf of de bestelwagen kort voor de deur kan staan. De technieker brengt de toestellen tot waar ze moeten staan, ook in de kelder.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar loont vanuit Namen zelden",
      alinea:
        "Ons afhaalpunt ligt op **ongeveer een uur rijden**, en die rit maakt u heen en terug, bij het ophalen en bij het terugbrengen. Een bouwdroger moet bovendien **rechtop vervoerd worden**. Voor een kelder bij de rivier kiest u beter voor levering: dan meet de technieker bij de start hoe nat de muren zijn.",
    },
    buren: ["la-bruyere", "fernelmont", "profondeville", "floreffe", "assesse"],
    faq: [
      {
        q: "Mijn kelder stond onder water toen de Maas hoog stond. Wanneer zet ik een droger?",
        a: "Pas als het staande water weg is en de kelder leeggemaakt is. Een droger haalt vocht uit vloer en muren, niet het water dat nog op de vloer staat. Vermeld bij de reservatie hoe hoog het water stond, dan brengt de technieker de juiste combinatie van droger en ventilator mee.",
      },
      {
        q: "Leveren jullie ook in Jambes, Wépion en Salzinnes?",
        a: "Zeker, ook daar. Jambes, Wépion, Salzinnes, Bouge, Saint-Servais en de andere delen van de stad Namen vallen binnen ons leveringsgebied. Geef bij de reservatie het volledige adres op, dan plannen we de rit juist in.",
      },
      {
        q: "Mijn huis staat tegen de helling onder de citadel. Is dat vocht bouwvocht?",
        a: "Dat hangt ervan af of het terugkomt. Na een renovatie met nieuw pleisterwerk is het grotendeels bouwvocht, en dat droogt een toestel weg. Wordt de muur aan de bergkant na elke regenbui opnieuw nat, dan komt het water uit de helling. De vochtmeting bij de plaatsing toont welk van de twee het is.",
      },
      {
        q: "Kan een bouwdroger in een appartement boven een winkel in het centrum?",
        a: "Dat kan. De compacte droger van 50 liter per dag werkt op een standaard stopcontact en past daardoor ook in een kleiner appartement. Is er geen lift, meld dan op welke verdieping het toestel moet komen, zodat de technieker daar rekening mee houdt.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Geef ons ook door wie er bij de levering aanwezig is, bijvoorbeeld uw aannemer, zodat we weten met wie we de plaatsing afspreken.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gembloers",
    title: "Bouwdroger huren Gembloers, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gembloers? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gembloers",
    kicker: "Provincie Namen · het leemplateau van Haspengouw",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Gembloers, in het Frans **Gembloux**, ligt **op het leemplateau van Haspengouw**, de Hesbaye. Het stadje groeide rond een oude abdij. In de abdijgebouwen zit vandaag Gembloux Agro-Bio Tech, de landbouwfaculteit van de universiteit van Luik.",
      "Rond het centrum liggen landbouwdorpen als **Grand-Leez, Lonzée, Sauvenière, Ernage en Corroy-le-Château**. Gembloers ligt aan **de spoorlijn tussen Brussel en Namen**. Daardoor kwamen er veel nieuwe woningen en verkavelingen bij. Vanuit Aartselaar rijden we er in ongeveer een uur naartoe.",
    ],
    bouw: {
      kop: "Nieuwbouw op leem en hoeves die een woning worden",
      alineas: [
        "**Het meeste werk is nieuwbouw** in de verkavelingen rond het centrum en in de dorpen. Daar moeten **chape en pleisterwerk** op tijd droog zijn voor de vloerder. Leem laat water traag door. Een bouwput staat na een natte week lang onder water, en een woning die in de winter wind- en waterdicht wordt, zit vol vocht.",
        "Daarnaast worden **oude hoeves op het plateau verbouwd** tot woning. Ze hebben dikke muren in baksteen of kalksteen, **zonder vochtkering**, en vaak een stal of schuur die voor het eerst verwarmd wordt. Zo'n muur geeft zijn water traag af. Wie te vroeg pleistert of een houten vloer legt, riskeert schimmel of een vloer die gaat werken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling**: 70 liter per dag en geschikt tot ongeveer 400 m³, voldoende voor een gelijkvloers met verse chape." },
      { key: "ttk650", waarom: "Voor **een hoeve of schuur die een woning wordt**: grote, hoge ruimtes met veel natte muur, waar u 110 liter per dag nodig hebt." },
      { key: "ttv4500", waarom: "In een lange stal met dikke muren staat de lucht stil. **Deze ventilator (4 500 m³/u) brengt de droge lucht** tot in de verste hoek." },
      { key: "teddh30", waarom: "**Een winterwerf op het open plateau** koelt sterk af. Deze kachel houdt de ruimte boven 15 °C, zodat de condensdroger goed werkt. Aansluiten gebeurt op krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Gembloers: vlak bij de E411",
      alinea:
        "Gembloers ligt **een paar kilometer van de E411**. Vanuit Aartselaar zijn we er in ongeveer een uur. U kiest bij de reservatie een leverdatum, en we leveren **op afspraak**. Is de oprit van uw verkaveling nog niet aangelegd, meld dan waar de bestelwagen kan stoppen. Zo hoeft de technieker niet met een zware droger door de modder.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een rit van een uur",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ongeveer een uur rijden**, via de E411 en de ring rond Brussel. Moet u toch naar de streek rond Antwerpen, dan kunt u één toestel meenemen. Voor een volledige nieuwbouw met meerdere toestellen is **levering met plaatsing** eenvoudiger.",
    },
    buren: ["chastre", "walhain", "perwijs", "eghezee", "sombreffe"],
    faq: [
      {
        q: "Waarom blijft mijn bouwput in Gembloers zo lang nat?",
        a: "Omdat de leembodem van Haspengouw water slecht doorlaat. Na een natte periode blijft het water in de put staan en trekt het in de funderingsmuren. Eerst moet het staande water weg. Zodra de woning wind- en waterdicht is, haalt een droger het vocht uit de ruimte.",
      },
      {
        q: "Ik verbouw een hoeve in Grand-Leez. Wanneer mag ik pleisteren?",
        a: "Pas als de oude muren droog genoeg zijn. Bij dikke baksteen of kalksteen zonder vochtkering duurt dat langer dan bij nieuwbouw. Laat de technieker bij de plaatsing meten. Dan hebt u een vertrekpunt en ziet u bij elke volgende meting hoe ver het drogen staat.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een nieuwbouwwoning?",
        a: "Meestal één droger van 70 liter per verdieping met verse chape, aangevuld met een ventilator als de ruimte lang of opgedeeld is. Geef bij de reservatie de oppervlakte en het aantal verdiepingen op, dan stellen we de combinatie daarop samen.",
      },
      {
        q: "Leveren jullie ook in Corroy-le-Château en Lonzée?",
        a: "Alle deelgemeenten van Gembloers vallen binnen ons leveringsgebied, van Corroy-le-Château en Bossière tot Lonzée, Sauvenière en Ernage. Op het platteland helpt het als u bij de reservatie aangeeft langs waar de werf bereikbaar is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "eghezee",
    title: "Bouwdroger huren Éghezée, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Éghezée? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Éghezée",
    kicker: "Provincie Namen · graanland langs de E411",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Éghezée ligt **in het open graanland van Haspengouw**, ten noordoosten van Namen. Deze uitgestrekte landelijke gemeente telt een reeks dorpen, zoals **Leuze, Longchamps, Aische-en-Refail, Taviers en Noville-sur-Mehaigne**. Door de gemeente stroomt de Mehaigne, een zijrivier van de Maas.",
      "Het landschap bestaat uit **grote akkers met graan en suikerbieten** en **hoeves in vierkant**: een gesloten erf met woonhuis, stallen en schuur rond een binnenkoer. De E411 loopt door de gemeente, en langs die as kwamen er nieuwe woningen bij. Vanuit Aartselaar rijden we in ongeveer een uur tot hier.",
    ],
    bouw: {
      kop: "Een vierkantshoeve verbouwen en nieuwbouw in de dorpen",
      alineas: [
        "**Veel projecten hier zijn verbouwingen van een vierkantshoeve**: de schuur of de stallen worden een woning, een praktijkruimte of een vakantiewoning. De muren zijn **een halve meter dik**, zonder spouw of vochtkering, en de vloeren liggen rechtstreeks op de grond. Met een nieuwe chape en nieuw pleisterwerk komt er veel water in een ruimte die nooit verwarmd werd.",
        "**In de dorpen langs de E411** gaat het vaker om nieuwbouw op leem, en die grond houdt water vast. **In de vallei van de Mehaigne** liggen oudere woningen lager en dichter bij het water. Bij een renovatie daar krijgt u vaak te maken met een vochtige kelder of een koud gelijkvloers.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur of stal in een vierkantshoeve** die een woning wordt: hoge, grote ruimtes waar 110 liter per dag het verschil maakt." },
      { key: "revolution", waarom: "**Voor een onverwarmde hoevekelder** of een stal in de winter: deze adsorptiedroger neemt ook in een koude ruimte vocht op." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning in Leuze of Longchamps: 70 liter per dag, ruim voldoende voor een gelijkvloers met verse chape." },
      { key: "radiaal2250", waarom: "Een nieuwe chape in een lange stal droogt aan de randen het traagst. **Deze radiaalventilator blaast gericht over de vloer** tot in de hoeken." },
    ],
    levering: {
      kop: "Leveren in Éghezée: van de E411 tot op het erf",
      alinea:
        "Éghezée heeft **een eigen afrit op de E411**. De rit vanuit Aartselaar duurt ongeveer een uur. Bij de reservatie kiest u een leverdatum, en we leveren **op afspraak**. Hebt u een hoeve met een binnenkoer, meld dan langs welke poort de bestelwagen het erf op kan. De technieker zet de toestellen per ruimte en legt uit waar het condenswater naartoe moet.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: alleen als u toch die kant op moet",
      alinea:
        "Vanuit Éghezée bent u **ongeveer een uur** onderweg naar ons afhaalpunt, en even lang terug. Voor één toestel kan dat, als u toch richting Antwerpen moet. Voor een hoeve met meerdere droogzones laat u beter leveren: **de technieker meet bij de start**, en die meting hebt u nodig voor uw aannemer.",
    },
    buren: ["gembloers", "fernelmont", "la-bruyere", "perwijs", "ramillies"],
    faq: [
      {
        q: "Hoe droog ik een schuur die we tot woning ombouwen?",
        a: "Houd de ramen dicht, zet een grote droger per ruimte en laat een ventilator de lucht in beweging houden. Een oude schuurmuur zonder vochtkering geeft water traag af, dus reken eerder op weken dan op dagen. De technieker meet bij de start, zodat u de vooruitgang kunt volgen.",
      },
      {
        q: "Werkt een bouwdroger in een onverwarmde hoeve in de winter?",
        a: "Een condensdroger verliest onder 15 °C veel rendement. In een koude stal of kelder kiest u daarom een adsorptiedroger, of u zet een elektrische bouwkachel naast de condensdroger. Vermeld bij de reservatie of de ruimte verwarmd wordt.",
      },
      {
        q: "Leveren jullie ook in de kleinere dorpen zoals Taviers of Branchon?",
        a: "Ook daar leveren we. De hele gemeente Éghezée valt binnen ons leveringsgebied, ook de kleinere dorpen in de vallei van de Mehaigne. Geef het volledige adres op en vermeld of het om een afgelegen hoeve gaat, dan houdt de planning rekening met de laatste kilometers over landbouwwegen.",
      },
      {
        q: "Hoeveel stroom verbruikt een droger op een hoeve met een oude installatie?",
        a: "De droger van 70 liter per dag vraagt ongeveer 1,1 kW, de grote van 110 liter ongeveer 1,4 kW. Een bouwkachel van 20 of 30 kW vraagt krachtstroom (400 V). Verdeel meerdere toestellen over verschillende kringen; de technieker kijkt dat bij de plaatsing na.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fernelmont",
    title: "Bouwdroger huren Fernelmont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fernelmont? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fernelmont",
    kicker: "Provincie Namen · landbouwdorpen ten oosten van Namen",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Fernelmont is **een landelijke gemeente ten noordoosten van Namen**, langs de E42 richting Luik. Het gemeentebestuur zit in **Noville-les-Bois**. Daarrond liggen dorpen als Hingeon, Franc-Waret, Marchovelette, Bierwart, Forville en Cortil-Wodon.",
      "Het is **graanland met grote akkers**, en de dorpen liggen nog rond hun hoeves en kerk. In Franc-Waret staat **een kasteel**. Door de ligging dicht bij Namen en de E42 kwamen er de voorbije decennia veel nieuwe woningen bij. Vanuit Aartselaar bent u er in ruim een uur.",
    ],
    bouw: {
      kop: "Hoevewoningen met dikke muren en nieuwe woningen op het plateau",
      alineas: [
        "**Veel woningen in Fernelmont zijn oude hoeves of dorpshuizen** in baksteen of kalksteen. Bij een renovatie komt er **een nieuwe vloer en nieuw pleisterwerk**, of wordt een stal bij het woonhuis getrokken. Die muren hebben vaak geen vochtkering en nemen in een natte winter water op. Laat daarom meten hoeveel vocht er al in zat vóór de werken.",
        "**Bij nieuwbouw op het plateau** speelt de leembodem mee: het water zakt traag weg, en een woning die tijdens een natte periode gebouwd wordt, droogt niet vanzelf. **Een open, onbeschut perceel** koelt in de winter snel af. Een bouwkachel naast de droger houdt de chape dan op schema.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Noville-les-Bois of Hingeon**: 70 liter per dag en geschikt tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor **een stal die bij het woonhuis getrokken wordt**: veel volume en veel natte muur tegelijk, dus 110 liter per dag." },
      { key: "teddh20", waarom: "Deze kachel van 20 kW brengt een onverwarmde hoevekamer boven 15 °C, zodat de condensdroger zijn werk doet. **Ze vraagt krachtstroom (400 V).**" },
      { key: "ttv4500", waarom: "**In een woning met dikke binnenmuren** raakt droge lucht niet vanzelf in elke kamer. Deze ventilator duwt ze door." },
    ],
    levering: {
      kop: "Leveren in Fernelmont: over Namen en de E42",
      alinea:
        "We rijden **via de E411 tot Namen en verder over de E42**, ruim een uur vanuit Aartselaar. U kiest een leverdatum bij de reservatie, en we leveren **op afspraak**. Ligt de werf aan een smalle landweg of achter een erfpoort, meld dat vooraf. Dan weet de technieker waar hij kan keren en hoe ver hij de toestellen moet dragen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Fernelmont is een flinke rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. U maakt die rit heen en terug bij het ophalen, en nog eens bij het terugbrengen. **Met levering bespaart u die tijd**, en de technieker meet bij plaatsing en ophaling hoe ver het drogen staat.",
    },
    buren: ["eghezee", "namen-stad", "andenne"],
    faq: [
      {
        q: "Hoe weet ik of mijn oude hoevemuur droog genoeg is om te pleisteren?",
        a: "Door te meten, niet door te voelen. Een dikke muur kan aan de oppervlakte droog lijken terwijl hij binnenin nog nat is. De technieker meet bij de plaatsing en bij het ophalen, zodat u een cijfer hebt om aan uw stukadoor te geven.",
      },
      {
        q: "Moet ik thuis zijn als de droger in Fernelmont geleverd wordt?",
        a: "Iemand moet de technieker binnenlaten en tonen waar de toestellen moeten staan. Daarom spreken we het levermoment vooraf met u af. Is uw aannemer elke dag op de werf, dan kan hij de levering ook in ontvangst nemen.",
      },
      {
        q: "Mag de droger 's nachts blijven draaien in een bewoonde hoeve?",
        a: "Ja, de toestellen zijn gemaakt om dag en nacht te draaien. In dezelfde kamer hoort u ze wel. Plaats de droger daarom in de ruimte die gerenoveerd wordt en sluit de deur, dan droogt die ruimte ook sneller.",
      },
      {
        q: "Wat doe ik met het condenswater als er geen afvoer is?",
        a: "Het toestel vangt het water op in een reservoir dat u op tijd leegmaakt, of het pompt het via een slang naar een emmer of een buitenafvoer. Op een werf zonder sanitair kiest de technieker bij de plaatsing de handigste oplossing en legt hij uit hoe vaak u moet ledigen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "la-bruyere",
    title: "Bouwdroger huren La Bruyère, 100% Drooggarantie",
    description:
      "Bouwdroger huren in La Bruyère? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in La Bruyère",
    kicker: "Provincie Namen · het plateau boven Namen",
    rit: { afstand: "circa 88 km", tijd: "ongeveer een uur" },
    intro: [
      "La Bruyère ligt **op het plateau net ten noorden van Namen**, tussen Gembloers en de stad. Het gemeentehuis staat in **Rhisnes**. De andere dorpen zijn Émines, Meux, Bovesse, Saint-Denis, Villers-lez-Heest en Warisoulx.",
      "Het is **een landelijke gemeente met akkers en verspreide hoeves**. Door de korte afstand tot Namen en de snelwegen is ze sterk gegroeid. Naast **recente verkavelingen** staan er oude dorpshuizen in kalksteen of baksteen. Vanuit Aartselaar rijden we er in ongeveer een uur heen.",
    ],
    bouw: {
      kop: "Verkavelingen op leem en dorpshuizen in steen",
      alineas: [
        "**De nieuwe woningen in Rhisnes, Émines en Meux** staan op leem, zoals overal op het plateau. Een bouwput blijft daardoor lang nat, en **een woning die dichtgaat, bevat veel water** uit beton, chape en pleister. Wilt u de vloerder op tijd laten komen, dan moet dat water er actief uit.",
        "**De oudere huizen in de dorpskernen** hebben dikke muren zonder spouw. Bij een renovatie wordt vaak **de vloer uitgebroken en vernieuwd**, of komt er isolatie tegen de binnenkant van de buitenmuur. In beide gevallen moet de muur droog zijn vóór u hem afwerkt. Anders zit het vocht opgesloten achter de isolatie.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling op het plateau**: 70 liter per dag, ruim voldoende voor een gelijkvloers met verse chape." },
      { key: "ttk170", waarom: "Voor **één kamer in een dorpshuis** die u aan de binnenkant isoleert: een compacte droger van 50 liter per dag op een standaard stopcontact." },
      { key: "radiaal2250", waarom: "**Voor een nieuwe chape** die droog moet zijn voor de vloerder: deze radiaalventilator blaast droge lucht vlak over het oppervlak." },
      { key: "teddh30", waarom: "Heeft uw nieuwbouw in de winter nog geen verwarming, dan brengt deze kachel de ruimte op **de temperatuur waarbij de droger goed werkt**. Ze werkt op krachtstroom van 400 V." },
    ],
    levering: {
      kop: "Leveren in La Bruyère: vlak bij de snelweg",
      alinea:
        "La Bruyère ligt **dicht bij het knooppunt van de E411 en de E42**, op ongeveer een uur van Aartselaar. U kiest bij het reserveren een leverdatum, en we spreken het levermoment **op afspraak** met u af. Op een nieuwbouwwerf meldt u best of de oprit al verhard is. Zo niet, dan neemt de technieker een steekkar mee en zoekt hij de kortste weg naar binnen.",
    },
    afhalen: {
      kop: "Afhalen: een uur heen, een uur terug",
      alinea:
        "U rijdt **ongeveer een uur** tot ons afhaalpunt in Aartselaar. Een kleine droger die rechtop in uw wagen past, kunt u zelf halen. Een grotere droger of een kachel samen met een droger past zelden in een personenwagen. Dan is **levering de praktische keuze**.",
    },
    buren: ["namen-stad", "gembloers", "eghezee"],
    faq: [
      {
        q: "Ik isoleer de buitenmuur van mijn dorpshuis aan de binnenkant. Moet die eerst drogen?",
        a: "Eerst drogen, ja. Vocht dat achter de isolatie opgesloten raakt, kan niet meer weg en leidt tot schimmel of beschadigd pleisterwerk. Laat de muur meten voor u hem dichtmaakt. Is hij nog nat, dan droogt een droger met een ventilator hem in de dagen ervoor.",
      },
      {
        q: "Hoe lang moet een chape drogen in een nieuwbouw in Rhisnes?",
        a: "Dat hangt af van de dikte, het type chape en de temperatuur. De vloerder bepaalt welke restvochtigheid zijn vloer toelaat. Met een droger en een ventilator gaat het veel sneller dan vanzelf, en de technieker meet bij het ophalen zodat u een cijfer hebt.",
      },
      {
        q: "Wat kost een bouwdroger huren in La Bruyère?",
        a: "De huurprijs per toestel en de prijs voor levering en ophaling staan op onze prijzenpagina en in de reservatie. U ziet het totaalbedrag voor u bevestigt. Twijfelt u welke toestellen u nodig hebt, bel of mail ons dan vooraf.",
      },
      {
        q: "Kan ik de huurperiode verlengen als de woning nog niet droog is?",
        a: "Natuurlijk. Toont de meting bij de geplande ophaling dat het nog niet droog genoeg is, of ziet u dat zelf aankomen, dan kunt u de huur verlengen. Laat het ons liefst een paar dagen vooraf weten, dan passen we de planning aan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sombreffe",
    title: "Bouwdroger huren Sombreffe, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sombreffe? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sombreffe",
    kicker: "Provincie Namen · Ligny en het plateau bij Fleurus",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Sombreffe ligt **in het westen van de provincie Namen**, op de grens met Henegouwen, tussen Gembloers en Fleurus. De gemeente telt vier dorpen: **Sombreffe, Ligny, Tongrinne en Boignée**. Ligny is bekend van de slag van 1815, twee dagen voor Waterloo.",
      "Het landschap is **open akkerland op leem**, met grote hoeves en dorpen die langs de steenwegen gegroeid zijn. In Sombreffe staat ook **een kasteel**. Charleroi en Namen liggen dichtbij, en daarom verschijnen er nieuwe woningen aan de rand van de dorpen. Een bestelwagen uit Aartselaar is er in ongeveer een uur.",
    ],
    bouw: {
      kop: "Hoeves langs de steenweg en nieuwbouw aan de dorpsrand",
      alineas: [
        "**In Ligny en Tongrinne** staan grote hoeves en oude dorpswoningen, vaak in baksteen. Bij een verbouwing komen er **nieuwe vloeren, een nieuwe badkamer en pleisterwerk** in muren die al lang zonder vochtkering staan. Het bouwvocht komt dan bovenop het vocht dat de muur al had. Dat droogt trager dan de planning van de aannemer voorziet.",
        "**Aan de rand van de dorpen** staan nieuwe woningen op leem. Na een natte periode **blijft de grond verzadigd**, en een woning die dan dichtgaat, houdt het water uit chape en pleister binnen. Een droger van het juiste formaat haalt dat water eruit voor de afwerking begint, op voorwaarde dat de ramen dicht blijven.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouw aan de dorpsrand van Sombreffe**: 70 liter per dag en geschikt tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor **een grote hoeve in Ligny of Tongrinne** die in één keer gerenoveerd wordt: meerdere ruimtes en veel natte muur, dus 110 liter per dag." },
      { key: "ttv4500", waarom: "In een hoevewoning met kamers achter elkaar **verdeelt deze ventilator de droge lucht** over het hele gelijkvloers." },
      { key: "ttk170", waarom: "**Voor een badkamer of één kamer** die apart gerenoveerd wordt terwijl u in de rest van het huis blijft wonen." },
    ],
    levering: {
      kop: "Leveren in Sombreffe: over de E411 en Gembloers",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer een uur**, langs de ring rond Brussel, de E411 en Gembloers. De leverdatum kiest u bij de reservatie; we komen **op afspraak**. Hebt u een hoeve met een binnenkoer, meld dan langs welke kant de technieker binnenkomt. Zo hoeft hij de toestellen niet over het hele erf te dragen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ongeveer een uur rijden",
      alinea:
        "Ons afhaalpunt ligt op **ongeveer een uur rijden** van Sombreffe. Moet u al in de buurt van Antwerpen zijn, dan kunt u een kleine droger meenemen. Houd er rekening mee dat **een droger rechtop vervoerd moet worden**. Voor een grotere droger hebt u een bestelwagen of een ruime break nodig.",
    },
    buren: ["gembloers", "jemeppe-sur-sambre", "fleurus"],
    faq: [
      {
        q: "Mijn hoeve in Ligny heeft geen vochtkering. Helpt een bouwdroger dan wel?",
        a: "Voor het bouwvocht van de renovatie wel: dat haalt de droger uit de ruimte. Optrekkend vocht uit de grond lost hij niet blijvend op, want dat komt na het drogen terug. De technieker meet bij de plaatsing of het vocht onderaan de muur hoger is dan bovenaan.",
      },
      {
        q: "Kunnen jullie leveren in Boignée en Tongrinne?",
        a: "Alle vier de dorpen van Sombreffe vallen binnen ons leveringsgebied: Sombreffe, Ligny, Tongrinne en Boignée. Geef het volledige adres op bij de reservatie. Voor een hoeve buiten de dorpskern helpt een korte beschrijving van de toegang.",
      },
      {
        q: "Kan de droger in een bewoonde woning staan tijdens de badkamerrenovatie?",
        a: "Dat gaat goed: de kleinste droger, 50 liter per dag, is compact en heeft genoeg aan een standaard stopcontact. Zet hem in de badkamer en houd deur en raam dicht. Zo droogt het nieuwe pleisterwerk of de tegellijm zonder dat de rest van het huis vochtig wordt.",
      },
      {
        q: "Moet ik de ramen openzetten terwijl de droger werkt?",
        a: "Nee. Een droger werkt in een gesloten ruimte. Open ramen laten vochtige buitenlucht binnen, en dan droogt het toestel de buitenlucht in plaats van uw muren. Kort verluchten wanneer u de ruimte binnenkomt, is geen probleem.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jemeppe-sur-sambre",
    title: "Bouwdroger huren Jemeppe-sur-Sambre, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Jemeppe-sur-Sambre? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Jemeppe-sur-Sambre",
    kicker: "Provincie Namen · de vallei van de Samber",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Jemeppe-sur-Sambre ligt **in de vallei van de Samber**, tussen Namen en Charleroi. Naast Jemeppe zelf horen **Spy, Moustier-sur-Sambre, Ham-sur-Sambre, Mornimont, Onoz, Balâtre en Saint-Martin** bij de gemeente. Spy is bekend door de grot waar skeletten van neanderthalers gevonden werden.",
      "Langs de Samber stond hier lang **zware nijverheid**, onder meer chemische bedrijven. Daarvan getuigen **de arbeiderswoningen in de dorpen bij het water**. Verder van de rivier liggen de landelijkere dorpen en de nieuwere woningen. De rit vanuit Aartselaar duurt ruim een uur.",
    ],
    bouw: {
      kop: "Rijhuizen bij de Samber en woningen op de helling",
      alineas: [
        "**In de dorpen aan de Samber** staan veel oudere rijwoningen, gebouwd voor wie in de fabrieken werkte. Ze liggen laag, dicht bij het water, en hebben vaak **een kelder of een gelijkvloers zonder vochtkering**. Na hoog water of na een renovatie blijft het vocht daar lang in de muren zitten. Een koud, vochtig gelijkvloers droogt niet vanzelf.",
        "**Op de hellingen boven de vallei** wordt meer nieuw gebouwd. Daar gaat het om **chape en pleisterwerk** in een nieuwe woning, of om een kelder in de helling die van de bergkant water krijgt. Bij de plaatsing doet de technieker een vochtmeting. Zo weet u of het vocht uit de bouw komt of uit de grond.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kelder in een huis aan de Samber** die nat stond: 110 liter per dag, zodat het vocht eruit gaat voor het dieper in de muren trekt." },
      { key: "revolution", waarom: "**Voor een koud gelijkvloers bij het water**: deze adsorptiedroger blijft vocht opnemen, ook als de temperatuur onder 15 °C blijft." },
      { key: "ttk350", waarom: "Voor een nieuwbouw op de helling: 70 liter per dag en geschikt tot ongeveer 400 m³, genoeg voor een volledige verdieping." },
      { key: "radiaal2250", waarom: "Voor een natte keldervloer bij de rivier: **deze radiaalventilator blaast over de vloer** tot in de hoeken waar het water het langst blijft." },
    ],
    levering: {
      kop: "Leveren in Jemeppe-sur-Sambre: via Namen of via Charleroi",
      alinea:
        "We rijden **via de E411 en de E42** en zijn ruim een uur onderweg vanuit Aartselaar. U kiest bij het reserveren een leverdatum, en we leveren **op afspraak**. Gaat het om een kelder na wateroverlast, meld dan hoe hoog het water stond en of het al weg is. Dan brengt de technieker meteen de juiste toestellen mee.",
    },
    afhalen: {
      kop: "Afhalen vanuit de Sambervallei kost een halve voormiddag",
      alinea:
        "Naar ons afhaalpunt bent u **ruim een uur** onderweg, en even lang terug. Dat loont alleen als u toch naar de streek rond Antwerpen moet. Na waterschade is levering de betere keuze: **u blijft bij de kelder** en de technieker brengt alles mee.",
    },
    buren: ["sambreville", "sombreffe", "gembloers", "floreffe"],
    faq: [
      {
        q: "Mijn huis aan de Samber heeft een natte kelder. Is dat bouwvocht of grondwater?",
        a: "Het kan allebei, en het verschil bepaalt of een droger helpt. Na een renovatie of na hoog water haalt een droger het vocht er blijvend uit. Komt het water bij elke regenperiode terug door de vloer, dan is het grondwater en moet u eerst de oorzaak aanpakken.",
      },
      {
        q: "Leveren jullie ook in Spy, Moustier en Ham-sur-Sambre?",
        a: "Alle deelgemeenten van Jemeppe-sur-Sambre vallen binnen ons leveringsgebied, van Moustier en Ham-sur-Sambre aan de rivier tot Spy en Saint-Martin. Vermeld het volledige adres bij de reservatie, dan plannen we de rit correct.",
      },
      {
        q: "Hoe lang moet een oude rijwoning drogen na een renovatie?",
        a: "Een oud huis met dikke bakstenen muren zonder vochtkering geeft zijn water traag af. Reken op enkele weken, niet op enkele dagen. Het gaat het snelst met de ramen dicht, een droger per verdieping en een ventilator tegen de natste muur.",
      },
      {
        q: "Is een adsorptiedroger beter dan een condensdroger in een kelder?",
        a: "In een koude kelder wel. Een condensdroger heeft warmte nodig en verliest onder 15 °C veel rendement. Een adsorptiedroger neemt ook bij lagere temperaturen vocht op. In een verwarmde kelder doet een condensdroger het prima, eventueel met een bouwkachel erbij.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sambreville",
    title: "Bouwdroger huren Sambreville, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sambreville? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sambreville",
    kicker: "Provincie Namen · Auvelais, Tamines en de Basse-Sambre",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Sambreville is **een fusiegemeente aan de Samber**, tussen Charleroi en Namen. De naam is jong, de dorpen zijn oud: **Auvelais, Tamines, Arsimont, Falisolle, Keumiée, Moignelée en Velaine-sur-Sambre**. Samen vormen ze het hart van de streek die de Basse-Sambre heet.",
      "Die streek leefde lang van **steenkool, glas en metaal**. Daarvan getuigen **de lange rijen arbeiderswoningen** in Tamines en Auvelais. Vandaag wordt er veel gerenoveerd, en wie een oud rijhuis koopt, begint vaak met vloeren en pleisterwerk. Vanuit Aartselaar rijden we er in ruim een uur heen.",
    ],
    bouw: {
      kop: "Arbeiderswoningen in baksteen en kelders aan de rivier",
      alineas: [
        "**De rijhuizen in Tamines en Auvelais** zijn gebouwd in baksteen, vaak **zonder spouw en zonder vochtkering**, met een smalle trap en een kelder onder de voorkamer. Zo'n woning wordt vaak in één keer gerenoveerd: nieuwe chape, nieuw pleisterwerk, een nieuwe badkamer. Al dat water moet eruit voor de vloer en de verf erop kunnen.",
        "**Dicht bij de Samber** ligt de grond laag en staat het grondwater hoog. Kelders en gelijkvloersen van huizen aan het water blijven daardoor koel en vochtig, vooral na een natte winter of na hoog water. **De technieker meet bij de plaatsing** hoe nat de muren zijn, zodat u weet waar u begint.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smal rijhuis met een steile trap**: deze compacte droger van 50 liter per dag is geschikt tot ongeveer 250 m³." },
      { key: "ttk350", waarom: "Voor **een rijwoning die in één keer gerenoveerd wordt**: 70 liter per dag, genoeg voor een gelijkvloers met verse chape." },
      { key: "teddh30", waarom: "**Voor de kelder onder de voorkamer**, die bij de Samber koud blijft. Pas boven 15 °C werkt een condensdroger op volle kracht. Deze kachel vraagt krachtstroom (400 V)." },
      { key: "ttv4500", waarom: "In een smal, diep rijhuis gaat de droge lucht niet vanzelf van voor naar achter. **Deze ventilator zorgt daarvoor.**" },
    ],
    levering: {
      kop: "Leveren in Sambreville: met de bestelwagen voor het rijhuis",
      alinea:
        "Vanuit Aartselaar is het **ruim een uur rijden**, via de ring rond Brussel en de E411 of langs Charleroi. Bij de reservatie legt u de leverdatum vast; het precieze moment spreken we **op afspraak** af. In een straat met rijhuizen meldt u best vooraf of de bestelwagen kort voor de deur kan staan. De technieker draagt de toestellen naar binnen en zet ze per verdieping.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is vanuit Sambreville een lange rit",
      alinea:
        "Ons afhaalpunt ligt op **ruim een uur rijden**, en die rit maakt u twee keer heen en terug per huurperiode. Dat loont zelden. Bij levering krijgt u bovendien **een meting bij de start en bij het ophalen**, en die zegt bij een oud bakstenen huis veel.",
    },
    buren: ["jemeppe-sur-sambre", "fosses-la-ville", "fleurus", "aiseau-presles"],
    faq: [
      {
        q: "Ik heb een oud rijhuis gekocht in Tamines. Waar begin ik met drogen?",
        a: "Met meten. Bij een oud huis zonder vochtkering wilt u weten hoeveel vocht er al in de muren zat voor u begint te renoveren. Daarna droogt u per fase: eerst na de chape, dan na het pleisterwerk. De technieker meet bij elke plaatsing en ophaling.",
      },
      {
        q: "Past een bouwdroger op de smalle trap van een arbeiderswoning?",
        a: "De compacte droger van 50 liter per dag is daarvoor gemaakt. Voor de droger van 70 liter hebt u wat meer breedte nodig. Meld bij de reservatie dat het om een smalle of steile trap gaat, dan kiezen we het toestel daarop.",
      },
      {
        q: "Hoe droog ik een koude kelder dicht bij de Samber?",
        a: "Met een condensdroger en een elektrische bouwkachel samen, of met een adsorptiedroger die geen warmte nodig heeft. Een condensdroger werkt onder 15 °C slecht. Houd de kelderdeur dicht, zodat de droger niet de lucht van het hele huis moet verwerken.",
      },
      {
        q: "Ik heb een vraag over het toestel en spreek liever Frans. Kan dat?",
        a: "Stelt u uw vraag liever in het Frans? Mail of bel ons dan gerust. Bij de plaatsing toont de technieker hoe u het toestel bedient en het reservoir leegmaakt; laat ook uw aannemer daarbij aanwezig zijn als hij op de werf werkt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "andenne",
    title: "Bouwdroger huren Andenne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Andenne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Andenne",
    kicker: "Namen · de Maasstad tussen Namen en Hoei",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Andenne ligt **aan de Maas, halfweg tussen Namen en Hoei**. Het centrum groeide rond de collegiale Sainte-Begge, en de beer uit de stichtingslegende komt elk jaar terug in het **berencarnaval**. Seilles ligt aan de overkant van de rivier en hoort bij dezelfde gemeente.",
      "De vallei is hier smal, met kalkrotsen aan beide oevers. Sclayn, Namêche en Landenne liggen tegen de helling of in een zijdal, en verder van de rivier begint het landbouwplateau. Vanuit ons magazijn in Aartselaar rijden we **ruim een uur** naar Andenne.",
    ],
    bouw: {
      kop: "Kelders bij de Maas en huizen tegen de rots",
      alineas: [
        "Langs de kaaien en in de lage straten van het centrum staan rijwoningen met **een kelder die niet ver boven het rivierpeil ligt**. Staat de Maas hoog, dan stijgt ook het grondwater. Een pas gerenoveerde kelder krijgt dat vocht dan via de vloer en de onderkant van de muren. Laat daarom eerst meten of het om bouwvocht gaat of om vocht van onderuit.",
        "In Sclayn, Namêche en de straten tegen de helling staat de achtergevel vaak tegen rots of aarde. Die muur blijft koud en neemt na een natte periode water op. Brengt u **nieuwe pleister op een stenen muur of een nieuwe chape op een oude vloer** aan, houd dan de ramen dicht, zet in de winter een kachel bij en kies een droger die het volume aankan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kelder aan de Maaskant die na hoog water nat staat.** Met 110 liter per dag en een bereik tot 600 m³ haalt hij het vocht eruit voor het diep in de muren trekt." },
      { key: "radiaal2250", waarom: "Deze spatwaterdichte radiaalventilator (IP55) **blaast over een natte keldervloer** en in de hoeken naast de trap, waar het water het langst blijft liggen." },
      { key: "teddh30", waarom: "**Voor een woning met de achtergevel tegen de rots**, die in de winter koud blijft. Zonder warmte zakt het rendement van de droger en geeft de muur haar water traag af. De kachel vraagt een 400 V-aansluiting." },
      { key: "ttk170", waarom: "Voor een badkamer of slaapkamer in een rijwoning in het centrum. **Compact en zuinig (0,75 kW)**, dus makkelijk over een smalle trap naar boven te brengen." },
    ],
    levering: {
      kop: "Leveren in Andenne: langs de E411 naar de Maas",
      alinea:
        "We rijden **via de ring rond Brussel en de E411 naar Namen** en dan verder naar Andenne, samen ruim een uur. Bij de reservatie kiest u een leverdatum; het precieze uur spreken we met u af, want in Wallonië leveren we **op afspraak**. Woont u in Seilles of hoog op de helling, laat dan weten of de bestelwagen tot aan de deur kan.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: ruim een uur per richting",
      alinea:
        "Afhalen betekent vanuit Andenne ruim een uur heen en evenveel terug, en een droger moet **rechtop in de wagen**. Bent u toch in de buurt van Antwerpen, dan kan het. Meestal is levering eenvoudiger: de technieker plaatst de toestellen en kijkt meteen hoe nat de kelder is.",
    },
    buren: ["namen-stad", "fernelmont", "ohey", "gesves"],
    faq: [
      {
        q: "Mijn kelder in Andenne staat bij hoog water van de Maas vochtig. Lost een bouwdroger dat op?",
        a: "Na een renovatie of na water in de kelder haalt een droger het opgestapelde vocht uit muren en vloer. Komt het water telkens terug wanneer de Maas stijgt, dan gaat het om grondwater en niet om bouwvocht. Een vochtmeting laat zien welke van de twee de grootste rol speelt.",
      },
      {
        q: "Leveren jullie ook in Seilles, aan de andere kant van de Maas?",
        a: "Ja, Seilles hoort bij Andenne en valt binnen onze leverzone. Geef bij de reservatie het volledige adres door en vermeld hoe de toegang is als u in een smalle straat langs de rivier woont. Het leveruur spreken we daarna met u af.",
      },
      {
        q: "Hoe droog ik een woning met de achtergevel tegen de rots?",
        a: "Zet de droger in de koudste ruimte, houd de ramen dicht en plaats in het stookseizoen een kachel bij, want een koude stenen muur geeft zijn water traag af. Reken eerder op weken dan op dagen. Een meting bij de start en bij de ophaling toont hoeveel het vocht in de muur gedaald is.",
      },
      {
        q: "Kan ik voor de praktische afspraken in het Frans terecht?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Deze pagina en de opvolging van uw reservatie zijn in het Nederlands, maar praktische zaken zoals de toegang tot de woning of de plaats van de toestellen regelen we samen met u.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ohey",
    title: "Bouwdroger huren Ohey, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ohey? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ohey",
    kicker: "Namen · landelijk Condroz boven de Maas",
    rit: { afstand: "circa 115 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Ohey ligt **op het Condroz-plateau, ten zuiden van Andenne**. De gemeente bestaat uit verspreide dorpen: Haillot, Évelette, Goesnes, Jallet, Perwez en Ohey zelf. Het landschap wisselt tussen **langgerekte ruggen en dalen**, met akkers, weiden en bosranden.",
      "De dorpen zijn opgetrokken in **zandsteen en kalksteen uit de streek**, vaak met hoeves rond een binnenplaats. Wie hier verbouwt, werkt dus meestal aan een massieve stenen gevel en zelden aan een spouwmuur. Vanuit Aartselaar zijn we **bijna anderhalf uur** onderweg naar Ohey.",
    ],
    bouw: {
      kop: "Hoeves in natuursteen die tot woning worden",
      alineas: [
        "Een **hoeve of schuur die tot woning verbouwd wordt**, krijgt in één keer een nieuwe vloerplaat, chape, binnenpleister en vaak een binnenmuur tegen de oude gevel. Dat brengt veel water in een groot en hoog volume, en de dikke stenen muren houden de ruimte koel. **Eén groot toestel met een ventilator** werkt daar beter dan drie kleine.",
        "In een ouder dorpshuis komt het vocht vaak uit twee bronnen: de renovatie zelf en **de muurvoet**, waar nooit een vochtkering geplaatst is. Laat na het afkappen van oude pleister eerst meten. Een droger haalt het bouwvocht eruit, maar opstijgend vocht vraagt daarna een eigen oplossing.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur of stal**: 110 liter per dag en een bereik tot 600 m³, genoeg voor een hoog volume met nieuwe chape en pleister." },
      { key: "ttv4500", waarom: "In een lange hoeve met een open dakstructuur blijft vochtige lucht in de hoeken hangen. **Deze ventilator verplaatst 4 500 m³ lucht per uur** en houdt de hele ruimte in beweging." },
      { key: "teddh30", waarom: "**Natuursteen houdt de kou vast.** Op een winterwerf in een onverwarmde hoeve brengt deze kachel van 30 kW de ruimte op een temperatuur waarbij de droger rendeert. Hij werkt op krachtstroom (400 V)." },
      { key: "ttk350", waarom: "Voor een **dorpshuis in Haillot of Évelette** met nieuwe pleister op het gelijkvloers: 70 liter per dag, voor ruimtes tot 400 m³." },
    ],
    levering: {
      kop: "Leveren in Ohey: via Namen of Andenne het plateau op",
      alinea:
        "We nemen de **E411 naar Namen** en rijden langs Andenne het plateau op, in totaal bijna anderhalf uur. U kiest een leverdatum bij de reservatie, en het uur leggen we samen vast: in Wallonië leveren we **op afspraak**. Ligt uw hoeve aan een veldweg of achter een smalle oprit, vermeld dat dan, zodat de technieker weet waar hij kan keren.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een lange rit voor één toestel",
      alinea:
        "Vanuit Ohey rijdt u bijna anderhalf uur naar ons afhaalpunt en evenveel terug. Voor een verbouwde hoeve met meerdere toestellen past dat bovendien niet in een personenwagen. **Levering ligt hier meer voor de hand**: de technieker brengt alles mee en zet de opstelling meteen goed.",
    },
    buren: ["andenne", "gesves", "havelange"],
    faq: [
      {
        q: "Hoeveel toestellen heb ik nodig voor een verbouwde Condrozische hoeve?",
        a: "Dat hangt af van het volume, de dikte van de chape en de hoeveelheid nieuwe pleister. Een grote schuur met een hoge nok vraagt vaak een groot toestel en een ventilator per zone. De Calculator rekent het uit op basis van uw maten, en de technieker stuurt bij de plaatsing bij waar nodig.",
      },
      {
        q: "Mijn stenen gevel blijft vochtig na de renovatie. Is dat bouwvocht?",
        a: "Deels mogelijk. Nieuwe pleister en mortel brengen water mee dat een droger eruit haalt. Zit het vocht vooral in de onderste halve meter en komt het steeds terug, dan gaat het waarschijnlijk om opstijgend vocht. Een vochtmeting bij de start maakt dat onderscheid duidelijk.",
      },
      {
        q: "Kan de bestelwagen tot aan een afgelegen hoeve rijden?",
        a: "Meestal wel, ook over een verharde veldweg. Is de toegang onverhard of erg smal, meld dat dan bij de reservatie. Dan plannen we de levering zo dat de technieker niet achteruit een lange oprit af moet en weet hij hoe ver hij de toestellen moet rollen.",
      },
      {
        q: "Is drogen in de winter zinvol in een onverwarmd huis op het plateau?",
        a: "Ja, op voorwaarde dat u warmte toevoegt. Onder 15 °C neemt de lucht weinig vocht op en zakt het rendement van een condensdroger sterk. Een bouwkachel brengt de ruimte op temperatuur, en dan haalt de droger het vrijgekomen vocht wel uit de lucht.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gesves",
    title: "Bouwdroger huren Gesves, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gesves? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gesves",
    kicker: "Namen · dorpen in de dalen van de Condroz",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Gesves ligt **in het noorden van de Condroz, ten oosten van Namen**. Bij de gemeente horen Faulx-les-Tombes, Haltinne, Mozet en Sorée. Het reliëf is uitgesproken, met **beboste hellingen en smalle valleien**, zoals die van de Samson, die naar de Maas loopt.",
      "Mozet hoort bij de erkende mooiste dorpen van Wallonië en is gebouwd in **grijze kalksteen**. Dat materiaal bepaalt de hele gemeente: wie in Gesves verbouwt, heeft meestal met massieve stenen muren te maken. Vanuit Aartselaar rijden we **ruim een uur** tot hier.",
    ],
    bouw: {
      kop: "Kalksteen in het dal, koude muren aan de helling",
      alineas: [
        "**In de valleibodem** staan de huizen dicht bij een beek, op een vochtige ondergrond. Een kelder krijgt er bij aanhoudende regen soms water. Na herstel of renovatie moet zo'n kelder **volledig droog zijn voor er een nieuwe vloer in komt**, anders zit het vocht straks onder de tegels.",
        "**Tegen de helling** staan woningen met één zijde half in de grond. Die muur blijft het hele jaar koud en voelt na de winter klam aan. Plant u nieuwe binnenpleister of een voorzetwand, laat de muur dan eerst drogen. Anders sluit u het vocht op achter de afwerking.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis in kalksteen na een verbouwing**: 70 liter per dag voor ruimtes tot 400 m³, genoeg voor een volledig gelijkvloers." },
      { key: "revolution", waarom: "**Voor een voorzetwand of zwevende vloer tegen een koude muur.** Deze adsorptiedroger blaast droge lucht via slangen in de constructie en blijft ook in een koude ruimte werken." },
      { key: "radiaal2250", waarom: "Na water in een kelder in het dal blaast deze radiaalventilator **gericht over de vloer**, zodat de dekvloer niet onder een nat laagje lucht blijft liggen." },
      { key: "teddh20", waarom: "**Voor een kelder of afgesloten ruimte tegen de helling.** Deze kachel van 20 kW brengt het lokaal op temperatuur voor de droger en vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Gesves: over Namen de valleien in",
      alinea:
        "De rit gaat **via de E411 tot voorbij Namen** en dan over de gewestwegen de dorpen in, samen ruim een uur. Bij het reserveren kiest u de leverdatum; het uur bellen we met u af, omdat we in Wallonië **op afspraak** leveren. Sommige straten in Mozet en Faulx-les-Tombes zijn smal en steil. Vermeld de toegang, dan houdt de technieker er rekening mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Gesves",
      alinea:
        "Ons afhaalpunt ligt ruim een uur rijden van Gesves. Met laden en lossen erbij kost een afhaling u dus **al snel een halve dag**, en een droger moet rechtop vervoerd worden. Bij levering valt dat weg en zet de technieker de toestellen meteen op de juiste plek.",
    },
    buren: ["namen-stad", "andenne", "ohey", "assesse"],
    faq: [
      {
        q: "Mag ik een voorzetwand plaatsen tegen een muur die nog vochtig is?",
        a: "Liever niet. Achter een voorzetwand of nieuwe pleisterlaag kan het vocht niet meer weg, met schimmel of loskomende afwerking als gevolg. Laat de muur eerst drogen en meten. Staat de wand er al, dan kan een adsorptiedroger via slangen droge lucht in de holle ruimte erachter blazen.",
      },
      {
        q: "Werkt een bouwdroger in een koude kelder in het dal?",
        a: "Een condensdroger verliest onder 15 °C een groot deel van zijn rendement. In een koude kelder zet u er daarom een kachel naast, of kiest u een adsorptiedroger, die bij lage temperatuur blijft werken. Welke van de twee past, hangt af van de ruimte en de hoeveelheid vocht.",
      },
      {
        q: "Hoe lang staat een droger in een kalkstenen huis in Mozet?",
        a: "Dat hangt af van de muurdikte, de hoeveelheid nieuwe pleister en of de woning verwarmd wordt. Een dikke stenen muur droogt traag, dus reken eerder op enkele weken. De juiste droogtijd volgt uit een meting bij de start en bij de ophaling, niet uit een vaste termijn.",
      },
      {
        q: "Rijden jullie ook naar Haltinne en Sorée?",
        a: "Ja, alle dorpen van Gesves liggen in onze leverzone. Geef bij de reservatie het volledige adres door, en beschrijf bij een afgelegen woning hoe de bestelwagen er het best komt. Het precieze leveruur spreken we nadien met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "assesse",
    title: "Bouwdroger huren Assesse, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Assesse? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Assesse",
    kicker: "Namen · aan de E411 in de Condroz",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Assesse ligt **in de Condroz, ten zuidoosten van Namen**, en wordt doorsneden door de E411 en de N4. Door die ligging zijn rond Courrière, Maillen en Sart-Bernard **nieuwe verkavelingen** bijgekomen, vaak voor mensen die in Namen werken. Vanuit Aartselaar zijn we hier in ruim een uur.",
      "De oude dorpen bleven intussen landelijk. **Crupet**, met zijn middeleeuwse donjon, hoort bij de mooiste dorpen van Wallonië, en ook in Florée en Sorinne-la-Longue staan **hoeves en huizen in natuursteen**. Zo vindt u in één gemeente twee heel verschillende soorten werven.",
    ],
    bouw: {
      kop: "Nieuwbouw op het plateau, oude steen in de dorpen",
      alineas: [
        "**In de nieuwe wijken** gaat het vooral om nieuwbouw: chape op vloerverwarming en pleisterwerk op elke muur, dat droog moet zijn voor de vloerder of de schilder komt. Wie kort na de ruwbouw wil intrekken, wint met een droger weken op de planning. **De chape bevat daarbij het meeste water.**",
        "**In Crupet, Florée en de andere oude kernen** worden stenen huizen en hoeves gerenoveerd. Het vocht zit daar in dikke muren zonder spouw, die traag reageren en in de winter koud blijven. Een droger met een kachel erbij en wat geduld werkt daar beter dan een toestel dat te groot is voor de ruimte.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Courrière of Maillen**: 70 liter per dag voor ruimtes tot 400 m³, genoeg voor een gelijkvloers met verse chape." },
      { key: "radiaal2250", waarom: "**Over de chape blazen** breekt het verzadigde laagje lucht net boven de vloer. Deze radiaalventilator stuurt de luchtstroom gericht over het oppervlak." },
      { key: "ttk650", waarom: "Voor **een grote nieuwbouw of een woning met kelder** die in één keer moet drogen: 110 liter per dag, voor ruimtes tot 600 m³." },
      { key: "teddh30", waarom: "**Voor een stenen huis in Crupet of Florée** dat tijdens de werken onverwarmd blijft. Met warmte erbij geeft de dikke muur haar water sneller af. Reken op een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Assesse: rechtstreeks over de E411",
      alinea:
        "Assesse heeft **een eigen afrit op de E411**. Vanuit Aartselaar nemen we de ring rond Brussel en dan de autosnelweg naar het zuiden, samen ruim een uur. Bij de reservatie kiest u de leverdatum, en het uur maken we met u af, want in Wallonië werken we **op afspraak**. Staat de werf nog in ruwbouw, meld dan welke stroomaansluiting er is.",
    },
    afhalen: {
      kop: "Zelf afhalen: de E411 terug naar Aartselaar",
      alinea:
        "Via de E411 en de ring ligt ons afhaalpunt ruim een uur van Assesse. Moet u toch met de bestelwagen naar de regio Antwerpen, dan kunt u een toestel meenemen; vervoer het **rechtop**. Voor een volledige nieuwbouw met meerdere toestellen is **levering eenvoudiger**.",
    },
    buren: ["namen-stad", "gesves", "profondeville", "yvoir"],
    faq: [
      {
        q: "Wanneer mag ik vloeren op de chape in een nieuwbouw in Assesse?",
        a: "Wanneer een meting aantoont dat het restvocht onder de grens van de vloerbekleding zit, niet na een vast aantal weken. Een droger met een ventilator versnelt dat sterk. Vraag uw vloerder welke waarde hij verwacht, en laat het restvocht meten voor hij begint.",
      },
      {
        q: "Heb ik op een nieuwbouwwerf zonder definitieve aansluiting genoeg stroom?",
        a: "Een droger en een ventilator werken op een standaard stopcontact, ook op een werfkast. Een bouwkachel van 30 kW vraagt een aansluiting van 400 V. Geef bij de reservatie door wat er op de werf beschikbaar is, dan stemmen we het pakket daarop af.",
      },
      {
        q: "Werkt een bouwdroger in een oud stenen huis zonder spouwmuur?",
        a: "Ja, maar trager dan in nieuwbouw. Een massieve muur geeft zijn water langzaam af en blijft in de winter koud. Houd de ramen dicht, zet een kachel bij als het koud is en laat aan het begin meten, zodat u later ziet hoeveel de muur werkelijk gedroogd is.",
      },
      {
        q: "Leveren jullie ook in Crupet en Sorinne-la-Longue?",
        a: "Ja, alle deelgemeenten van Assesse liggen in onze leverzone. In de Calculator ziet u het volledige bedrag van uw droogpakket voor u boekt. Na de reservatie bellen we om het leveruur op uw adres vast te leggen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "profondeville",
    title: "Bouwdroger huren Profondeville, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Profondeville? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Profondeville",
    kicker: "Namen · de Maasbocht onder de rotsen",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Profondeville ligt **aan de Maas, net stroomopwaarts van Namen**, in een bocht waar de rivier tussen steile oevers loopt. Bij Lustin rijzen de **rotsen van Frênes** boven het water uit. Langs de oever staan villa's en oudere huizen uit de tijd dat de Maasvallei een geliefde vakantiestreek was.",
      "Bij de gemeente horen ook Lustin, Rivière, Arbre, Lesve en Bois-de-Villers, deels op de helling en deels op het plateau. Dat geeft **drie soorten woningen**: aan de kaai, tegen de rots en in een verkaveling op het plateau. Vanuit Aartselaar rijden we ruim een uur naar Profondeville.",
    ],
    bouw: {
      kop: "Aan de oever, tegen de rots, op het plateau",
      alineas: [
        "**Aan de Maaskant** ligt het gelijkvloers laag en de kelder dicht bij het rivierpeil. Na hoog water of bij een renovatie met een nieuwe vloer moet die kelder volledig drogen. Een groot toestel en een ventilator op de vloer halen het meeste water eruit, maar **het grondwater zelf blijft**. Laat daarom meten of de muren nog vocht van buitenaf krijgen.",
        "Huizen tegen de rots hebben vaak een achtergevel in de helling, en de kamers aan die kant zijn koud en klam. **Op het plateau rond Bois-de-Villers en Lesve** gaat het eerder om nieuwbouw en uitbreidingen, met chape en pleister op een vaste planning. Elke situatie vraagt een ander pakket.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kelder aan de Maaskant na hoog water**: 110 liter per dag, voor ruimtes tot 600 m³. Zo verdwijnt het vocht voor het zich in de muren vastzet." },
      { key: "ttv4500", waarom: "In een **villa met hoge plafonds aan de oever** staat de lucht anders stil. Deze ventilator verplaatst 4 500 m³ per uur en houdt de hele ruimte in beweging." },
      { key: "teddh20", waarom: "**Voor een koude kamer aan de rotskant.** Deze kachel van 20 kW brengt één ruimte op temperatuur, zodat de droger zijn werk kan doen. Hij werkt op krachtstroom." },
      { key: "ttk350", waarom: "Voor **een nieuwbouw of uitbreiding op het plateau van Bois-de-Villers**: 70 liter per dag voor een gelijkvloers met verse chape." },
    ],
    levering: {
      kop: "Leveren in Profondeville: over Namen langs de Maas",
      alinea:
        "We rijden **via de E411 naar Namen** en volgen dan de Maas tot Profondeville, in totaal ruim een uur. U kiest de leverdatum bij het boeken; het uur leggen we nadien telefonisch vast, want in Wallonië leveren we **op afspraak**. De weg langs de rivier is smal en in het seizoen druk. Meld of de bestelwagen voor de deur kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit de Maasvallei",
      alinea:
        "Naar ons afhaalpunt bent u ruim een uur onderweg, en evenveel terug, als het rond Brussel meezit. Een droger moet rechtop in de wagen, en voor een kelder na hoog water hebt u er meestal meer dan één nodig. **Levering spaart u die rit uit**, en de technieker zet de opstelling meteen goed.",
    },
    buren: ["namen-stad", "assesse", "yvoir", "floreffe", "fosses-la-ville"],
    faq: [
      {
        q: "Mijn kelder aan de Maas heeft water gehad. Wanneer mag de droger erin?",
        a: "Zodra het staande water weg is en er geen nieuw water meer binnenkomt. Pomp eerst, verwijder het slib en begin dan pas te drogen; anders droogt u een kelder die zich opnieuw vult. Een meting toont of de muren nog water van buitenaf krijgen.",
      },
      {
        q: "Kan de technieker een toestel tot in een villa tegen de helling brengen?",
        a: "Meestal wel, ook als er trappen in de tuin liggen. Vermeld bij de reservatie hoeveel treden er zijn en hoe breed de doorgang is. Dan weet de technieker vooraf wat hem te wachten staat en brengt hij het juiste materiaal mee om de toestellen te verplaatsen.",
      },
      {
        q: "Waarom blijft de kamer aan de rotskant klam, ook na de renovatie?",
        a: "Omdat die muur tegen de helling staat en koud blijft. Bouwvocht uit nieuwe pleister haalt een droger eruit, maar water dat via de rots binnendringt komt terug. Een meting aan het begin en aan het einde laat zien welk deel van het vocht blijvend gedaald is.",
      },
      {
        q: "Leveren jullie ook in Lustin, Rivière en Lesve?",
        a: "Ja, alle deelgemeenten van Profondeville vallen in onze leverzone, zowel aan de rivier als op het plateau. Geef bij de reservatie het volledige adres en de toegang door. Daarna spreken we samen het leveruur op de gekozen datum af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "floreffe",
    title: "Bouwdroger huren Floreffe, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Floreffe? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Floreffe",
    kicker: "Namen · de abdij boven de Samber",
    rit: { afstand: "circa 100 km", tijd: "iets meer dan een uur" },
    intro: [
      "Floreffe ligt **aan de Samber, enkele kilometers stroomopwaarts van Namen**. Boven het dal staat de **abdij van Floreffe**, in de twaalfde eeuw gesticht door de norbertijnen. Vandaag huist er een school, en het abdijbier draagt de naam verder.",
      "Bij de gemeente horen Franière, Floriffoux en Soye. Franière en Floriffoux liggen **in het Samberdal**, met oudere woningen langs het water en het spoor. Soye en de hogere delen van Floreffe liggen op de helling, met recentere woningen en verkavelingen. Vanuit Aartselaar rijden we iets meer dan een uur.",
    ],
    bouw: {
      kop: "Het Samberdal en de helling erboven",
      alineas: [
        "**In het dal bij Franière en Floriffoux** staan rijwoningen en arbeidershuizen dicht bij de rivier, met een kelder in een vochtige ondergrond. Wie zo'n huis opknapt, vindt vaak oude pleister vol vocht en een vloer zonder isolatie. Na het afkappen en opnieuw pleisteren volstaat meestal **een compacte droger per ruimte**, op voorwaarde dat de deur dicht blijft.",
        "**Op de helling** staan woningen uit de laatste decennia die gerenoveerd of uitgebreid worden: een nieuwe keuken met tegelvloer, een zolder die bewoonbaar wordt, een aanbouw met chape. Daar draait het vooral om tempo. De afwerking moet erop, en de chape bepaalt wanneer dat kan.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een rijwoning in Franière met nieuwe pleister**: 50 liter per dag op een standaard stopcontact, en compact genoeg om van kamer naar kamer te verplaatsen." },
      { key: "ttk350", waarom: "Voor een **aanbouw of verbouwde zolder in Soye**: 70 liter per dag voor ruimtes tot 400 m³." },
      { key: "radiaal2250", waarom: "**Blaast gericht en laag over een nieuwe chape** in een aanbouw, zodat de tegelzetter sneller aan de slag kan." },
      { key: "teddh20", waarom: "**Voor een vochtige kelder in het Samberdal** die het hele jaar koel blijft. Deze kachel van 20 kW op 400 V brengt hem op een temperatuur waarbij de droger rendeert." },
    ],
    levering: {
      kop: "Leveren in Floreffe: via de E42 tot in het Samberdal",
      alinea:
        "We rijden **over de ring rond Brussel naar de E42**, die vlak bij Floreffe loopt; reken op iets meer dan een uur. Bij de reservatie kiest u een leverdatum. Het uur spreken we met u af, want in Wallonië leveren we **op afspraak**. In het dal lopen sommige straten tussen spoor en rivier, met weinig ruimte om te stoppen. Zeg vooraf waar de bestelwagen even kan staan.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: iets meer dan een uur per richting",
      alinea:
        "Ons afhaalpunt ligt iets meer dan een uur rijden van Floreffe. Heen en terug kost een afhaling u dus **algauw een halve dag**, en de droger moet rechtop vervoerd worden. Levering is meestal de verstandigste keuze, vooral als u meer dan één toestel nodig hebt.",
    },
    buren: ["namen-stad", "profondeville", "fosses-la-ville", "sambreville", "jemeppe-sur-sambre"],
    faq: [
      {
        q: "Hoe droog ik een oude rijwoning in Franière na het afkappen van de pleister?",
        a: "Laat eerst uitdrogen wat na het afkappen bloot ligt, en pleister pas daarna opnieuw. Een droger per verdieping met ramen en deuren dicht gaat het snelst. Een meting bij de start en bij de ophaling laat zien of de muur klaar is voor de nieuwe laag.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een aanbouw met chape?",
        a: "Voor een doorsnee aanbouw volstaat meestal één droger met een ventilator die over de vloer blaast. De Calculator rekent uw pakket uit op basis van oppervlakte, laagdikte en materiaal, en toont het bedrag voor u boekt.",
      },
      {
        q: "Mijn kelder vlak bij de Samber voelt altijd klam. Helpt een droger?",
        a: "Een droger haalt het vocht uit de lucht en uit muren die na een renovatie nat zijn. Is de kelder klam omdat het grondwater hoog staat, dan droogt hij maar tijdelijk: het vocht keert terug zodra het toestel weg is. Laat de oorzaak daarom eerst meten.",
      },
      {
        q: "Komen jullie ook tot aan de woningen in de buurt van de abdij?",
        a: "Ja, heel Floreffe ligt in onze leverzone, ook de straten op de helling onder de abdij. Zijn ze smal of steil, vermeld dat dan bij de reservatie. Zo weet de technieker vooraf waar hij kan uitladen en hoe hij de toestellen tot binnen brengt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fosses-la-ville",
    title: "Bouwdroger huren Fosses-la-Ville, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fosses-la-Ville? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fosses-la-Ville",
    kicker: "Namen · de Chinels-stad tussen Samber en Maas",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Fosses-la-Ville ligt **tussen de Samber en de Maas, ten zuiden van Floreffe**. Het stadje groeide rond de collegiale Sint-Feuillen en is in de streek bekend om **de Chinels**, de gemaskerde figuren van het carnaval rond halfvasten. Vanuit Aartselaar rijden we ruim een uur tot hier.",
      "Rond de kern liggen Vitrival, Sart-Saint-Laurent, Sart-Eustache, Aisemont en Le Roux. Het landschap is **open landbouwgebied** met beboste randen en kleine beken. Stenen dorpshuizen en hoeves staan er naast woningen uit de jaren zeventig en later.",
    ],
    bouw: {
      kop: "Een oud stadscentrum en open land eromheen",
      alineas: [
        "**In het centrum rond de collegiale** staan rijwoningen in steen en baksteen, met kelders en een gelijkvloers dat vaak geen vochtkering heeft. Bij een renovatie komt daar nieuwe pleister op oude muren bij. Die mengeling van bouwvocht en oud vocht droogt traag, dus werk met **één toestel per verdieping**, houd de deuren dicht en laat bij de start meten.",
        "**In de dorpen op het plateau** worden hoeves en woningen uit de jaren zeventig aangepakt: nieuwe vloeren, een geïsoleerde chape, een badkamer. Het land ligt er open en winderig, en in de winter is het koud. Een werf die dan onverwarmd blijft, droogt alleen met warmte erbij.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning uit de jaren zeventig met nieuwe chape**: 70 liter per dag voor ruimtes tot 400 m³, geschikt voor een volledig gelijkvloers." },
      { key: "ttk170", waarom: "Voor **een rijwoning in het centrum rond de collegiale**: compact, 0,75 kW, en makkelijk van kamer naar kamer te verplaatsen." },
      { key: "teddh30", waarom: "**Voor een winterwerf op het open plateau**, waar een onverwarmd huis snel afkoelt. Met warmte erbij blijft de droger op volle capaciteit werken. Deze kachel vraagt krachtstroom (400 V)." },
      { key: "ttv4500", waarom: "In een **lange hoeve met meerdere ruimten achter elkaar** zet deze ventilator de lucht in beweging, zodat elke kamer droge lucht krijgt." },
    ],
    levering: {
      kop: "Leveren in Fosses-la-Ville: over de E42 het plateau op",
      alinea:
        "De rit loopt **over de ring rond Brussel en de E42** en dan zuidwaarts het plateau op, samen ruim een uur. Bij het boeken kiest u de leverdatum, en het uur regelen we met u, want in Wallonië leveren we **op afspraak**. Tijdens het carnaval is het centrum afgesloten. Valt uw levering in die periode, meld het dan, zodat we een andere dag kiezen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Entre-Sambre-et-Meuse",
      alinea:
        "Vanuit Fosses-la-Ville rijdt u ruim een uur naar ons afhaalpunt, en dan nog eens terug. Wie een hoeve verbouwt, heeft bovendien vaak meer dan één toestel nodig, en die passen zelden samen in een personenwagen. **Laat ons leveren**: dan staan de toestellen meteen op hun plaats.",
    },
    buren: ["floreffe", "profondeville", "mettet", "sambreville"],
    faq: [
      {
        q: "Kunnen jullie leveren tijdens het carnaval van Fosses-la-Ville?",
        a: "Het centrum is dan grotendeels afgesloten, dus een levering in de kern plannen we liever op een andere dag. In de omliggende dorpen is het meestal geen probleem. Vermeld bij de reservatie dat uw adres in het centrum ligt, dan zoeken we samen een geschikte datum.",
      },
      {
        q: "Hoe droog ik een woning uit de jaren zeventig na een nieuwe chape?",
        a: "Met een droger die het volume aankan en een ventilator die laag over de vloer blaast, met de ramen dicht. Een chape van enkele centimeters heeft weken nodig, en met de juiste toestellen gaat dat sneller. Een meting bij de ophaling toont of de vloerder kan beginnen.",
      },
      {
        q: "Heb ik een kachel nodig als ik in de winter op het plateau verbouw?",
        a: "Als de woning tijdens de werken niet verwarmd wordt, dan wel. Onder 15 °C werkt een condensdroger veel minder goed en geeft de muur haar water traag af. De kachel van 30 kW vraagt een aansluiting van 400 V, dus vermeld bij de reservatie wat er op de werf is.",
      },
      {
        q: "Valt Le Roux of Aisemont ook binnen jullie leverzone?",
        a: "Ja, alle deelgemeenten van Fosses-la-Ville horen erbij. Geef bij de reservatie het volledige adres door en kies een leverdatum. Het uur van de levering leggen we daarna samen met u vast.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "mettet",
    title: "Bouwdroger huren Mettet, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Mettet? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Mettet",
    kicker: "Namen · het circuit op het plateau",
    rit: { afstand: "circa 120 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Mettet ligt **op het plateau van Entre-Sambre-et-Meuse**, tussen Fosses-la-Ville en Florennes. Buiten de streek kent men de gemeente vooral van het **circuit Jules Tacheny**, waar motor- en autowedstrijden gereden worden. Vanuit Aartselaar zijn we bijna anderhalf uur onderweg.",
      "Het is een landelijke gemeente met dorpen als **Saint-Gérard**, met de resten van de abdij van Brogne, Biesme, Ermeton-sur-Biert, Furnaux, Graux en Oret. Op het open plateau wordt geboerd, en dat ziet u aan de bebouwing: grote hoeves, dorpshuizen in steen en verspreide nieuwbouw.",
    ],
    bouw: {
      kop: "Grote hoeves en open wind op het plateau",
      alineas: [
        "Een **hoeve die tot woning of gîte verbouwd wordt**, is hier het typische project: hoge ruimtes, dikke muren, een nieuwe vloerplaat en veel pleister. Het volume is groot en de muren zijn koud, dus één toestel volstaat zelden. **Een droger per zone**, met een ventilator die de lucht door de lange ruimtes stuurt, houdt de planning haalbaar.",
        "Het plateau ligt hoog en open. In de winter koelt een onverwarmd huis er sneller af dan in een beschut dal. Voor **een nieuwbouw of renovatie in de koude maanden** betekent dat: warmte erbij. Wie dat overslaat, ziet de droger weinig liters opbrengen terwijl het werk wacht.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde hoeve of gîte met hoge plafonds**: 110 liter per dag, voor ruimtes tot 600 m³." },
      { key: "teddh30", waarom: "**Op het open plateau koelt een werf snel af.** Deze kachel van 30 kW brengt een grote ruimte op temperatuur zodat de droger rendeert, en werkt op 400 V." },
      { key: "ttv4500", waarom: "Voor **een lange hoeve met ruimtes achter elkaar**: met 4 500 m³ lucht per uur stuurt deze ventilator de droge lucht tot in de verste kamer." },
      { key: "revolution", waarom: "Voor **een vloeropbouw of isolatielaag die nat geworden is**: deze adsorptiedroger blaast droge lucht via slangen in de constructie, ook als het koud is." },
    ],
    levering: {
      kop: "Leveren in Mettet: het plateau ten zuiden van de Samber",
      alinea:
        "We rijden **via de ring rond Brussel en de E42** en dan het plateau op naar Mettet, samen bijna anderhalf uur. De leverdatum kiest u bij de reservatie; het uur stemmen we met u af, want in Wallonië leveren we **op afspraak**. Op een wedstrijdweekend is het druk rond het circuit. Laat het weten als uw levering in zo'n periode valt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna anderhalf uur per richting",
      alinea:
        "Mettet ligt bijna anderhalf uur rijden van ons afhaalpunt, en dan moet u nog terug. Voor een verbouwde hoeve met meerdere toestellen en een kachel past dat niet in een personenwagen. **Levering ligt hier voor de hand**: de technieker plaatst alles en zet de opstelling goed.",
    },
    buren: ["fosses-la-ville", "gerpinnes", "florennes", "anhee"],
    faq: [
      {
        q: "Hoeveel toestellen heb ik nodig voor een hoeve die een gîte wordt?",
        a: "Dat hangt af van het volume, het aantal ruimtes en hoeveel chape en pleister er nieuw zijn. Voor een grote hoeve rekent u meestal op meerdere drogers en ventilatoren, verdeeld per zone. De Calculator stelt het pakket samen op basis van uw maten.",
      },
      {
        q: "Werkt een bouwdroger in een onverwarmde hoeve op het plateau in de winter?",
        a: "Zonder warmte werkt hij slecht. Onder 15 °C haalt een condensdroger weinig water uit de lucht. Een bouwkachel brengt de ruimte op temperatuur, en dan werkt de droger weer op volle capaciteit. Houd er rekening mee dat een kachel van 30 kW krachtstroom vraagt.",
      },
      {
        q: "Wat als de isolatie onder mijn chape nat geworden is?",
        a: "Dan droogt een condensdroger alleen de bovenkant, en blijft het water onder de chape zitten. Een adsorptiedroger blaast via slangen droge lucht in de vloeropbouw. Of dat volstaat of de vloer eruit moet, blijkt pas na een meting ter plaatse.",
      },
      {
        q: "Leveren jullie in Saint-Gérard en Ermeton-sur-Biert?",
        a: "Ja, alle deelgemeenten van Mettet vallen in onze leverzone, ook de verspreide hoeves buiten de kernen. Geef bij de reservatie het adres en de toegang door, ook als de hoeve aan een lange oprit ligt. Het leveruur spreken we nadien met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dinant",
    title: "Bouwdroger huren Dinant, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dinant? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dinant",
    kicker: "Namen · de stad tussen Maas en rots",
    rit: { afstand: "circa 115 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Dinant ligt in **een smalle strook tussen de Maas en een steile rotswand**. Boven de stad staat de citadel, onder de rots de collegiale kerk met haar peervormige toren. Omdat er weinig ruimte is, loopt de stad in de lengte langs het water.",
      "Bij de gemeente horen ook **Anseremme**, waar de Lesse in de Maas uitmondt, Bouvignes en dorpen op het plateau zoals Falmignoul, Sorinnes en Foy-Notre-Dame. Vanuit ons magazijn in Aartselaar rijden we er bijna anderhalf uur over.",
    ],
    bouw: {
      kop: "Huizen tegen de rots en kelders aan de Maaskade",
      alineas: [
        "Veel woningen in het centrum staan **met hun achtergevel tegen de rots**. Achter die muur zitten kalksteen en grond, en bij regen trekt daar vocht in dat niets met de verbouwing te maken heeft. Na nieuw pleisterwerk wilt u weten welk vocht uit de werken komt en welk uit de wand. Daarom meet de technieker beide zones apart.",
        "Aan de kade ligt het gelijkvloers dicht bij het waterpeil van de Maas, en zware regen zet hier snel straten en kelders onder water. Na **waterschade** volgt u altijd dezelfde volgorde: eerst het staande water en het slib weg, daarna vloer, muren en kelder drogen tot de afwerking kan beginnen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na water in een gelijkvloers aan de Maaskade**: 110 liter per dag haalt het vocht uit vloer en muren voor het hoger in de muur trekt." },
      { key: "revolution", waarom: "Voor **de kamer tegen de rotswand** die koud blijft: deze adsorptiedroger neemt vocht op waar een condensdroger nauwelijks nog iets doet." },
      { key: "radiaal2250", waarom: "Blaast gericht over een natte vloer en in de hoeken van een kelder, waar het water na een overstroming het langst blijft zitten." },
      { key: "ttk350", waarom: "Voor **een smal stadshuis dat u per verdieping opknapt**: 70 liter per dag voor ruimtes tot 400 m³." },
    ],
    levering: {
      kop: "Leveren in Dinant: over Namen en langs de Maas",
      alinea:
        "We rijden over Namen en volgen daarna de Maas stroomopwaarts, samen bijna anderhalf uur. U kiest **een leverdatum** bij de reservatie; in Wallonië leveren we op afspraak. Langs de kade en in de smalle straten achter de collegiale kerk kan de bestelwagen niet overal stilstaan. Laat ons vooraf weten waar we kunnen laden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna drie uur heen en terug",
      alinea:
        "Ons afhaalpunt ligt op bijna anderhalf uur rijden van Dinant. U maakt die rit heen en terug bij de start en opnieuw bij het terugbrengen. Bij levering zet de technieker de toestellen per droogzone en doet hij **een vochtmeting bij de start**, en die hebt u nodig in een huis tegen de rots.",
    },
    buren: ["yvoir", "anhee", "onhaye", "hastiere", "houyet"],
    faq: [
      {
        q: "Mijn huis staat tegen de rotswand. Is dat vocht bouwvocht?",
        a: "Niet altijd. Pleisterwerk en chape geven hun water één keer af en zijn dan droog. Vocht uit de rots en de grond achter de muur komt na elke regenperiode terug. De technieker meet bij de plaatsing beide kanten, zodat u weet wat een droger hier kan oplossen.",
      },
      {
        q: "Wat doe ik eerst als de Maas mijn gelijkvloers bereikt heeft?",
        a: "Laat het staande water wegpompen, verwijder het slib en laat nakijken of de elektriciteit veilig is. Pas daarna heeft drogen zin. Vermeld bij de reservatie hoe hoog het water stond, dan stellen we de juiste combinatie van drogers en ventilatoren samen.",
      },
      {
        q: "Leveren jullie ook op het plateau, in Sorinnes of Foy-Notre-Dame?",
        a: "Ja, we leveren in alle deelgemeenten van Dinant, ook in de dorpen boven de vallei. Daar gaat het vaker om een verbouwde hoeve dan om een huis aan de kade. Geef de oppervlakte en de plafondhoogte door, dan stemmen we de toestellen af op dat grotere volume.",
      },
      {
        q: "Kan een droger in een kelder onder de stadswoning blijven draaien?",
        a: "Ja. De technieker legt de afvoerslang naar een putje of een gootsteen, zodat u geen reservoir hoeft te legen. In een koude kelder tegen de rots kiezen we liever de adsorptiedroger, omdat die ook bij lage temperatuur vocht blijft opnemen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "yvoir",
    title: "Bouwdroger huren Yvoir, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Yvoir? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Yvoir",
    kicker: "Namen · waar de Bocq in de Maas loopt",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Yvoir ligt **aan de Maas, waar de Bocq erin uitmondt**. De kern ligt in het dal, en ook Godinne ligt langs de Maas. Wie de Bocq landinwaarts volgt, komt door Purnode en Spontin, waar een kasteel naast de rivier staat.",
      "Op het plateau van de Condroz liggen **Durnal, Dorinne, Evrehailles en Mont**, dorpen met veel huizen in natuursteen. Daar worden oude hoeves, schuren en stallen geregeld tot woning verbouwd. Vanuit Aartselaar zijn we ruim een uur onderweg naar Yvoir.",
    ],
    bouw: {
      kop: "Lage oevers aan Maas en Bocq, hoeves in kalksteen",
      alineas: [
        "In de dalen van de Maas en de Bocq ligt het gelijkvloers laag en zit het grondwater dicht onder de vloer. Een kelder of benedenverdieping is daar na een natte winter vochtiger dan de rest van het huis. Bij een renovatie droogt u er **koude muren zonder vochtkering**. Een ventilator die de vochtige lucht van de wand wegblaast, versnelt dat.",
        "Op het plateau gaat het om grotere volumes. Een verbouwde hoeve krijgt vaak tegelijk **een nieuwe vloerplaat, chape en pleisterwerk**, achter dikke muren van kalksteen die hun water traag afgeven. Zet de hygrostaat van een groot toestel op een streefwaarde. Zo droogt alles gelijkmatig en scheurt het pleisterwerk niet.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve of schuur op het plateau die woning wordt**: 110 liter per dag voor ruimtes tot 600 m³." },
      { key: "ttv4500", waarom: "Voert de vochtige lucht langs een dikke kalkstenen muur weg, zodat de hele wand droogt en er geen natte hoek achterblijft." },
      { key: "revolution", waarom: "Voor **een lage kelder in het dal van de Bocq** die ook in de zomer koel blijft. Daar werkt een adsorptiedroger beter dan een condensdroger." },
      { key: "ttk350", waarom: "Voor een woning in Godinne of in de kern van Yvoir die u per verdieping opknapt: 70 liter per dag, met afvoerslang." },
    ],
    levering: {
      kop: "Leveren in Yvoir: langs de Maas of over het plateau",
      alinea:
        "We rijden over Namen en vandaar langs de Maas of over het plateau, naargelang uw adres. U kiest **een leverdatum** bij de reservatie, en het precieze uur spreken we met u af. In de dalen zijn sommige wegen smal en steil. Meld vooraf of de bestelwagen tot aan uw deur kan. De technieker zet de toestellen per droogzone en noteert de vochtwaarden.",
    },
    afhalen: {
      kop: "Zelf afhalen: meer rijden dan drogen",
      alinea:
        "Aartselaar ligt op ruim een uur van Yvoir. Die rit maakt u heen en terug, bij de start en bij het terugbrengen. Voor één los toestel kan het lonen als u toch richting Antwerpen moet. Voor een hoeve met meerdere ruimtes is **levering de logische keuze**.",
    },
    buren: ["anhee", "dinant", "profondeville", "assesse"],
    faq: [
      {
        q: "Hoeveel toestellen vraagt een verbouwde hoeve in Durnal of Spontin?",
        a: "Dat hangt af van het volume en van hoeveel nat werk er gebeurd is. Reken op een groot toestel per open ruimte en een ventilator waar de nieuwe chape ligt. Geef bij de reservatie de oppervlakte en de plafondhoogte door, dan berekenen we de opstelling vooraf.",
      },
      {
        q: "Waarom blijft mijn kelder aan de Bocq vochtig na het drogen?",
        a: "Een kelder zo dicht bij de rivier krijgt vocht van buitenaf zodra het grondwater stijgt. Een droger haalt het bouwvocht weg en houdt de ruimte bruikbaar. Water dat door de muur blijft komen, lost u aan de buitenkant op. De vochtmeting toont welk van de twee speelt.",
      },
      {
        q: "Hoe snel droogt een muur van natuursteen na nieuw kalkpleister?",
        a: "Trager dan een bakstenen binnenmuur, want een dikke kalkstenen wand houdt veel water vast en geeft het geleidelijk af. Reken eerder op weken dan op dagen. Zet de hygrostaat op een streefwaarde en niet op maximaal, zodat het pleisterwerk niet te snel uitdroogt.",
      },
      {
        q: "Komen jullie ook naar Godinne en Evrehailles?",
        a: "Ja, we leveren in alle deelgemeenten van Yvoir, langs de Maas en op het plateau. Ligt uw woning aan een smalle of steile weg, vermeld dat dan bij de reservatie. Zo weet de technieker vooraf waar hij kan uitladen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "anhee",
    title: "Bouwdroger huren Anhée, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Anhée? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Anhée",
    kicker: "Namen · de vallei van de Molignée",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Anhée ligt **op de linkeroever van de Maas**, waar de Molignée in de Maas uitmondt. Die kleine rivier slingert landinwaarts door een beboste vallei langs Warnant en Sosoye. Hoog boven het dal staat in Denée **de abdij van Maredsous**.",
      "Ook Annevoie-Rouillon, bekend om zijn tuinen, Bioul en Haut-le-Wastia horen bij de gemeente. U vindt er dorpskernen in grijze kalksteen, verspreide hoeves en woningen tegen de helling. Vanuit Aartselaar rijden we ruim een uur naar Anhée.",
    ],
    bouw: {
      kop: "Dorpshuizen in het dal, woningen in de helling",
      alineas: [
        "In het smalle dal van de Molignée staan de huizen dicht bij het water en vaak half tegen de helling. Zit het gelijkvloers met de achterkant in de grond, dan trekt er **vocht door de muur** zodra de bodem verzadigd is. Na een renovatie wilt u weten of het nog om bouwvocht gaat. De technieker meet daarom de muur aan de hellingkant en die aan de straatkant apart.",
        "Op het plateau rond Bioul en Denée staan grotere woningen en verbouwde hoeves met dikke stenen muren. Daar zit het meeste water in **de nieuwe chape**. Zet een groot toestel in de ruimte en een ventilator die laag over de vloer blaast. Zo haalt de vloer de waarde die de vloerder vraagt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis in Warnant of Sosoye**: 70 liter per dag, genoeg voor een dorpswoning tot 400 m³." },
      { key: "radiaal2250", waarom: "Blaast laag en gericht over **een verse chape in een verbouwde hoeve**, het deel van de werf dat het meeste water vasthoudt." },
      { key: "ttk650", waarom: "Voor een open woonruimte of een volledig gestripte hoeve: 110 liter per dag voor ruimtes tot 600 m³." },
      { key: "teddh20", waarom: "Warmt **een onverwarmd huis in de koele vallei** in de winter op tot boven 15 °C, zodat een condensdroger goed werkt. Werkt op 400 V." },
    ],
    levering: {
      kop: "Leveren in Anhée: via Namen en de linker Maasoever",
      alinea:
        "We rijden over de snelweg naar Namen en volgen daarna de Maas op de linkeroever. U kiest **een leverdatum** bij de reservatie; het uur van levering spreken we met u af. In de vallei van de Molignée zijn de wegen bochtig en smal. Meld of de bestelwagen tot aan uw deur kan. De technieker legt de afvoerslang en stelt de hygrostaat in voor hij vertrekt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Anhée: twee keer een lange rit",
      alinea:
        "Tot ons afhaalpunt in Aartselaar rijdt u ruim een uur, en die rit maakt u twee keer per huurperiode. Een bouwdroger moet bovendien **rechtop** vervoerd worden. Voor één toestel kan afhalen passen. Voor een hele woning laat u beter leveren.",
    },
    buren: ["yvoir", "dinant", "onhaye", "mettet", "profondeville"],
    faq: [
      {
        q: "Mijn huis in de vallei van de Molignée ligt tegen de helling. Wat kan een droger daar?",
        a: "Het bouwvocht van een renovatie haalt hij eruit. Vocht dat na elke regenperiode uit de helling door de muur komt, keert terug zodra het toestel weg is. De technieker meet bij de plaatsing beide kanten, zodat u weet waar u aan toe bent.",
      },
      {
        q: "Hoe droog ik een nieuwe chape in een verbouwde hoeve rond Bioul?",
        a: "Houd de ramen dicht, zet een groot toestel in de ruimte en laat een radiaalventilator laag over de vloer blazen. De vloerder bepaalt welke restvochtwaarde hij nodig heeft. Bij het ophalen meet de technieker opnieuw, zodat u een cijfer hebt om door te geven.",
      },
      {
        q: "Werkt een bouwdroger in een koud, onverwarmd huis in de winter?",
        a: "Een condensdroger heeft boven 15 °C nodig om goed te werken. In een koude woning zetten we daarom een elektrische bouwkachel bij, die de ruimte eerst opwarmt. In een kelder kiezen we liever een adsorptiedroger, die ook bij lage temperatuur blijft werken.",
      },
      {
        q: "Leveren jullie in Annevoie-Rouillon en Haut-le-Wastia?",
        a: "Ja, we rijden naar alle deelgemeenten van Anhée, ook naar de verspreide hoeves buiten de dorpskernen. Ligt uw adres aan een onverharde oprit of een smalle landweg, vermeld dat dan bij de reservatie. Zo weet de technieker vooraf waar hij kan laden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hastiere",
    title: "Bouwdroger huren Hastière, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hastière? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hastière",
    kicker: "Namen · aan de Maas, tegen de Franse grens",
    rit: { afstand: "circa 125 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "In Hastière komt **de Maas vanuit Frankrijk België binnen**. De dorpen liggen aan beide oevers: Hastière-par-delà met zijn romaanse kerk, Hastière-Lavaux, Waulsort, en richting de grens Hermeton-sur-Meuse, Heer en Agimont.",
      "Het dal is diep ingesneden, met beboste hellingen en kalksteen aan weerszijden. Naast de vaste bewoners zijn er veel **tweede verblijven en vakantiewoningen**, die soms maanden leeg en onverwarmd staan. Vanuit Aartselaar rijden we ongeveer anderhalf uur naar Hastière.",
    ],
    bouw: {
      kop: "Lage oevers en huizen die maanden leeg staan",
      alineas: [
        "Langs de Maas ligt het gelijkvloers van veel woningen laag, en bij hoog water wordt de kelder of berging als eerste nat. Is er water binnengekomen, haal dan **eerst het water en het slib weg**. Daarna droogt u met voldoende capaciteit tot vloer en muren klaar zijn voor de afwerking.",
        "Een **vakantiewoning die de hele winter dicht stond**, heeft koude muren en vochtige lucht. Knapt u zo'n huis in het voorjaar op met nieuw pleisterwerk of een nieuwe vloer, dan begint u in een koude ruimte. Een condensdroger werkt daar pas goed als u eerst opwarmt. Een **adsorptiedroger** heeft die warmte niet nodig.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een tweede verblijf dat de hele winter onverwarmd stond**: deze adsorptiedroger neemt ook in een koude ruimte vocht op." },
      { key: "teddh30", waarom: "Warmt een groot, koud huis aan de Maas eerst op, zodat een condensdroger zijn werk kan doen. Deze kachel van 30 kW vraagt 400 V." },
      { key: "ttk650", waarom: "**Na water in een gelijkvloers langs de oever**: 110 liter per dag haalt het vocht snel uit vloer en muren." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging in een lang, laag gelijkvloers, zodat er achter de kasten geen natte hoek blijft." },
    ],
    levering: {
      kop: "Leveren in Hastière: tot aan de grens, op afspraak",
      alinea:
        "We rijden over Namen en Dinant de Maas op, samen ongeveer anderhalf uur. U kiest **een leverdatum** bij de reservatie, en het uur spreken we met u af, want in Wallonië leveren we op afspraak. Woont u er niet vast, laat ons dan weten **wie de technieker binnenlaat**. Hij plaatst de toestellen, legt de afvoer en noteert de vochtwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: zelden de moeite vanuit Hastière",
      alinea:
        "Heen en terug naar ons afhaalpunt rijdt u ongeveer drie uur, bij de start en opnieuw bij het terugbrengen. Rijdt u zelf vanuit Vlaanderen naar uw tweede verblijf, dan kunt u het toestel onderweg meenemen. Vervoer het **rechtop** en zet het goed vast.",
    },
    buren: ["dinant", "onhaye", "doische"],
    faq: [
      {
        q: "Ik woon niet vast in Hastière. Moet ik bij de levering aanwezig zijn?",
        a: "Iemand moet de technieker binnenlaten en weten waar de toestellen mogen staan. Dat kan een buur, een aannemer of een beheerder zijn. Vermeld bij de reservatie wie dat is en hoe we die persoon bereiken, dan maken we met hem of haar de afspraak.",
      },
      {
        q: "Hoe droog ik een vakantiewoning die de hele winter leeg stond?",
        a: "Breng de ruimte eerst op temperatuur, want koude muren geven hun water nauwelijks af. Zet daarna een droger per verdieping en houd de ramen dicht. Blijft de woning koud, dan kiezen we een adsorptiedroger, die ook onder 15 °C blijft werken.",
      },
      {
        q: "Rijden jullie tot Heer en Agimont, vlak bij Givet?",
        a: "Ja, we leveren in alle deelgemeenten van Hastière, tot aan de grens. Geef bij de reservatie uw volledige adres door. Dan plannen we de rit vooraf en combineren we ze waar mogelijk met andere adressen in de streek.",
      },
      {
        q: "Kan de droger blijven draaien als er niemand in huis is?",
        a: "Ja. De technieker legt de afvoerslang naar een putje, een gootsteen of naar buiten, zodat het reservoir nooit vol raakt. Het toestel slaat zelf af zodra de hygrostaat de streefwaarde bereikt en springt weer aan als de luchtvochtigheid stijgt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "onhaye",
    title: "Bouwdroger huren Onhaye, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Onhaye? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Onhaye",
    kicker: "Namen · dorpen op het plateau boven de Maas",
    rit: { afstand: "circa 120 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Onhaye ligt **op het plateau ten westen van Dinant**, boven het dal van de Maas. De landelijke gemeente telt acht dorpen: Onhaye, Anthée, Falaën, Gerin, Miavoye, Serville, Sommière en Weillen. Ze liggen verspreid tussen akkers, weiden en bosranden.",
      "Bij Falaën staan in de vallei van de Molignée **de ruïnes van de burcht van Montaigle** op een rotspunt. Verder ziet u hier vooral hoeves in kalksteen, oude dorpswoningen en nieuwere huizen langs de wegen naar Dinant en Philippeville. Vanuit Aartselaar zijn we bijna anderhalf uur onderweg.",
    ],
    bouw: {
      kop: "Hoeves en dorpshuizen in kalksteen",
      alineas: [
        "Het typische huis hier is **een oude hoeve of dorpswoning in kalksteen**, met dikke muren en een vloer rechtstreeks op de grond. Bij een verbouwing komt er vaak een nieuwe vloerplaat met isolatie en chape, en worden de muren opnieuw bepleisterd. Zo brengt u veel water in een gebouw dat van zichzelf al traag droogt.",
        "Ook **stallen en schuren** worden vaker woonruimte. Het zijn grote, hoge ruimtes met weinig ramen, die in de winter koud blijven zolang de verwarming niet werkt. Combineer daar een groot toestel met een bouwkachel en zet een ventilator over de nieuwe vloer. Zo blijft de planning van de vloerder en de schilder haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur of stal die woning wordt**: 110 liter per dag, geschikt voor ruimtes tot 600 m³." },
      { key: "teddh30", waarom: "Warmt **een hoge, onverwarmde ruimte** in de winter op tot boven 15 °C, zodat de droger op volle capaciteit werkt. Daarvoor is krachtstroom (400 V) nodig." },
      { key: "radiaal2250", waarom: "Blaast laag over **een verse chape op een nieuwe vloerplaat**, het deel van de verbouwing dat het meeste water bevat." },
      { key: "ttk350", waarom: "Voor een dorpswoning die u kamer per kamer opknapt: 70 liter per dag bij een verbruik van 1,1 kW." },
    ],
    levering: {
      kop: "Leveren in Onhaye: via Dinant het plateau op",
      alinea:
        "Vanuit Aartselaar rijden we over Namen en Dinant naar het plateau, samen bijna anderhalf uur. U kiest **een leverdatum** bij de reservatie en we spreken het uur met u af. Ligt uw hoeve aan **een landweg of onverharde oprit**, meld dat dan vooraf. Zo weet de technieker waar de bestelwagen kan staan.",
    },
    afhalen: {
      kop: "Afhalen: een lange rit voor een zwaar toestel",
      alinea:
        "Naar ons afhaalpunt in Aartselaar rijdt u bijna anderhalf uur, en dat bij de start en opnieuw aan het einde van de huur. Een groot toestel is zwaar en moet rechtop mee. Voor een verbouwde hoeve met meerdere toestellen is **levering de verstandige keuze**.",
    },
    buren: ["dinant", "anhee", "hastiere", "florennes"],
    faq: [
      {
        q: "Hoe lang droogt een nieuwe vloer in een oude hoeve in Anthée of Weillen?",
        a: "Dat hangt af van de dikte en het type chape en van de temperatuur in de ruimte. In een koude hoeve gaat het pas vlot als u eerst opwarmt. De technieker meet bij de start en bij het ophalen, zodat u een cijfer hebt voor de vloerder.",
      },
      {
        q: "Werkt een droger in een stal zonder verwarming?",
        a: "Een condensdroger heeft warmte nodig: onder ongeveer 15 °C haalt hij veel minder water uit de lucht. In een onverwarmde stal combineren we de droger daarom met een elektrische bouwkachel. Kijk wel na of er een aansluiting van 400 V is voor de grote kachel.",
      },
      {
        q: "Leveren jullie in alle acht dorpen van Onhaye?",
        a: "Ja, van Onhaye zelf tot Falaën, Serville en Sommière. Veel adressen op het plateau liggen buiten de kern. Geef bij de reservatie door of de bestelwagen tot aan de deur kan, of dat de laatste meters over een veldweg gaan.",
      },
      {
        q: "Mag ik zelf de hygrostaat bijstellen tijdens de huur?",
        a: "Dat mag, maar zet hem niet op maximaal. Een kalkstenen muur met vers kalkpleister droogt beter in een gelijkmatig tempo, anders kan het pleisterwerk scheuren. De technieker stelt bij de plaatsing een streefwaarde in die bij uw werf past.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "houyet",
    title: "Bouwdroger huren Houyet, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Houyet? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Houyet",
    kicker: "Namen · aan de Lesse, tussen Famenne en Condroz",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Houyet ligt **aan de Lesse** en is in de zomer bekend als vertrekpunt van de kajaktochten naar Anseremme. Het dorp is in de vallei rond de rivier gegroeid. Vanuit ons magazijn in Aartselaar rijden we er ongeveer anderhalf uur over.",
      "De gemeente is uitgestrekt en landelijk. Ook **Celles**, met zijn romaanse kerk en het kasteel van Vêves in de buurt, hoort erbij, net als Wanlin, Hulsonniaux, Custinne en Ciergnon. Het zijn dorpen van grijze steen tussen bossen en weiden.",
    ],
    bouw: {
      kop: "Huizen in het Lessedal en hoeves op de hoogte",
      alineas: [
        "In de vallei van de Lesse staan woningen dicht bij de rivier en tegen de helling. Na veel regen stijgt het water snel en worden kelders en lage gelijkvloersen vochtig. Wie hier verbouwt, heeft te maken met **koude stenen muren** die hun water traag afgeven. Een ventilator die de lucht langs de wand in beweging houdt, versnelt het drogen.",
        "Op de hoogte rond Celles en Custinne worden oude hoeves verbouwd tot woning of **vakantieverblijf**, met nieuwe vloeren en nieuw pleisterwerk in grote ruimtes tegelijk. In de winter staat zo'n werf vaak onverwarmd. Dan moet er eerst warmte bij voor een condensdroger goed werkt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve rond Celles die vakantieverblijf wordt**: 110 liter per dag voor ruimtes tot 600 m³." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging langs **een koude stenen muur in het Lessedal**, zodat het vocht niet aan de wand blijft hangen." },
      { key: "revolution", waarom: "Voor **een kelder dicht bij de Lesse**: deze adsorptiedroger werkt ook in een koude ruimte, waar een condensdroger weinig rendeert." },
      { key: "teddh20", waarom: "Warmt een kleiner, onverwarmd dorpshuis in de winter op tot boven 15 °C, zodat de droger zijn werk kan doen. Vraagt 400 V." },
    ],
    levering: {
      kop: "Leveren in Houyet: over Namen en Ciney naar de Lesse",
      alinea:
        "We rijden over de E411 en dan via Ciney naar de Lesse, samen ongeveer anderhalf uur. U kiest **een leverdatum** bij de reservatie. Het uur spreken we met u af, zodat we de rit kunnen combineren met andere adressen in de streek. De technieker plaatst de toestellen per droogzone, legt de afvoerslang en noteert de vochtwaarden als vergelijkingspunt voor het ophalen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Houyet: drie uur rijden",
      alinea:
        "Heen en terug naar Aartselaar bent u ongeveer drie uur onderweg, en dat twee keer per huurperiode. Dat loont alleen als u zelf vanuit Vlaanderen naar uw tweede verblijf rijdt. Vervoer het toestel dan **rechtop**, want liggend kan er restwater uitlopen.",
    },
    buren: ["dinant", "ciney", "rochefort", "beauraing"],
    faq: [
      {
        q: "Mijn huis aan de Lesse wordt vochtig na hoog water. Helpt een droger?",
        a: "Voor het vocht dat na het hoge water in muren en vloer achterblijft, wel. Komt het water telkens terug langs de muur of door de vloer, dan lost een droger dat niet blijvend op. De technieker meet bij de plaatsing waar het vocht zit en hoe diep.",
      },
      {
        q: "Ik verbouw een hoeve tot vakantiewoning. Hoeveel toestellen heb ik nodig?",
        a: "Reken op een groot toestel per open ruimte, een ventilator waar de nieuwe vloer ligt en in de winter een bouwkachel. Geef bij de reservatie de oppervlakte en de plafondhoogte per ruimte door. Dan berekenen we de opstelling vooraf.",
      },
      {
        q: "Komen jullie ook naar Ciergnon, Hulsonniaux en Wanlin?",
        a: "Ja, we leveren in alle deelgemeenten van Houyet, in de vallei en op de hoogte. Sommige wegen langs de Lesse zijn smal. Meld bij de reservatie of de bestelwagen tot aan de deur kan, dan brengt de technieker een steekkar mee.",
      },
      {
        q: "Kan ik in de zomer huren, als de streek vol toeristen zit?",
        a: "Ja. De zomer is een gunstig moment om te drogen, want een condensdroger werkt beter bij hogere temperaturen. Alleen de wegen in de vallei zijn drukker. Daarom spreken we het uur van levering vooraf met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beauraing",
    title: "Bouwdroger huren Beauraing, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beauraing? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beauraing",
    kicker: "Namen · bedevaartsoord in de Famenne",
    rit: { afstand: "circa 135 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Beauraing is **een bekend Maria-bedevaartsoord**. Sinds de verschijningen in de jaren dertig komen er elk jaar pelgrims naar het heiligdom in het centrum. Rond die kern ligt een kleine stad met winkels, scholen en woonstraten.",
      "Daarbuiten is de gemeente groot en landelijk, met dorpen als Pondrôme, Winenne, Felenne, Focant en Vonêche. Het landschap is dat van **de Famenne**: glooiende weiden en bossen, met kalksteen en schiefer in de oude gebouwen. Vanuit Aartselaar zijn we ruim anderhalf uur onderweg.",
    ],
    bouw: {
      kop: "Stadswoningen rond het heiligdom, hoeves in de dorpen",
      alineas: [
        "In het centrum worden oudere woningen en handelspanden gerenoveerd, vaak tot appartement boven een winkel. Er komt **nieuw pleisterwerk per verdieping** en soms een nieuwe vloer, terwijl er beneden of ernaast gewoond of gewerkt wordt. Een compact toestel per ruimte past daar het best.",
        "In de dorpen staan hoeves en dorpshuizen in steen, en er wordt nieuw gebouwd op de zware **bodem van de Famenne**, die water slecht doorlaat. Een bouwput of een kelder in aanbouw blijft daardoor lang nat. Een groot toestel en een ventilator over de verse chape houden de planning van de vloerder haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een appartement boven een winkel in het centrum**: compact, 50 liter per dag en een verbruik van 0,75 kW." },
      { key: "ttk650", waarom: "Voor **nieuwbouw of een verbouwde hoeve in de dorpen**: 110 liter per dag voor ruimtes tot 600 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht over een verse chape, die in een nieuwbouw op de natte Famennebodem het meeste water bevat." },
      { key: "revolution", waarom: "Voor **een kelder in een oud stenen huis** die het hele jaar koel blijft. Daar haalt een adsorptiedroger meer vocht weg dan een condensdroger." },
    ],
    levering: {
      kop: "Leveren in Beauraing: onze rit naar de Famenne",
      alinea:
        "We rijden over Namen verder zuidwaarts, samen ruim anderhalf uur. U kiest **een leverdatum** bij de reservatie, en het uur spreken we met u af. Zo kunnen we de levering combineren met andere adressen in de streek. Rond het heiligdom zijn de straten op drukke dagen vol. Meld daarom waar de bestelwagen kan laden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Beauraing te ver",
      alinea:
        "Heen en terug naar ons afhaalpunt bent u meer dan drie uur onderweg, zonder file. Bij levering plaatst de technieker **de toestellen en meet hij de vochtwaarden**, en u spaart twee lange ritten uit. Afhalen loont hier alleen als u toch in de buurt van Antwerpen moet zijn.",
    },
    buren: ["houyet", "gedinne"],
    faq: [
      {
        q: "Hoe droog ik een appartement boven een winkel zonder de zaak te storen?",
        a: "Zet een compact toestel per kamer, houd de deuren dicht en leg de afvoerslang naar een gootsteen of putje. Ons kleinste toestel is stil genoeg voor een bewoonde ruimte. Vermeld bij de reservatie of de toegang via de winkel loopt, dan houden we daar rekening mee bij de afspraak.",
      },
      {
        q: "Waarom blijft een bouwput in de Famenne zo lang nat?",
        a: "De bodem bevat hier veel klei en schiefer en laat water slecht door. Regenwater blijft in en rond de bouwput staan en trekt in vloerplaat en muren. Een droger met voldoende capaciteit haalt dat vocht eruit, maar pomp het staande water eerst weg.",
      },
      {
        q: "Leveren jullie ook in Felenne, Focant en de andere dorpen?",
        a: "Ja, we leveren in alle deelgemeenten van Beauraing, ook in de kleinere dorpen. Ligt uw hoeve aan een smalle of onverharde weg, meld dat dan bij de reservatie. De technieker weet dan vooraf waar de bestelwagen kan staan.",
      },
      {
        q: "Hoe weet ik wanneer ik de droger mag laten ophalen?",
        a: "Dat bepaalt de meting, niet het gevoel. De technieker noteert bij de plaatsing de vochtwaarden van muur en vloer en meet bij het ophalen opnieuw. Vraagt uw vloerder of schilder een bepaalde waarde, geef die dan vooraf aan ons door.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ciney",
    title: "Bouwdroger huren Ciney, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ciney? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ciney",
    kicker: "Provincie Namen · de hoofdplaats van de Condroz",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Ciney is **de hoofdplaats van de Condroz**, het golvende plateau tussen Maas en Ourthe. De stad ligt aan **de spoorlijn Namen-Luxemburg** en is in de streek bekend om haar **veemarkt**. Bij de gemeente horen dorpen als Achêne, Leignon, Chevetogne, Sovet en Braibant.",
      "Het landschap wisselt **ruggen van zandsteen** af met **dalen in kalksteen**. Op de ruggen staan grote vierkantshoeves, en veel daarvan worden vandaag tot woning verbouwd. Bij zo'n verbouwing komt veel water in een gebouw dat zelf traag droogt. Vanuit ons magazijn in Aartselaar rijden we er in ongeveer anderhalf uur naartoe.",
    ],
    bouw: {
      kop: "Hoeves van blauwe steen en woningen rond de markt",
      alineas: [
        "Een Condrozische hoeve heeft **dikke muren van natuursteen** en meestal geen vochtkering. Wie een stal of schuur tot woning ombouwt, giet **een nieuwe chape** en zet binnenmuren met pleisterwerk. Dat aanmaakwater moet eruit, en **dikke, koude muren houden vocht lang vast**. De technieker meet bij de plaatsing hoe nat ze zijn, zodat u bij het ophalen kunt vergelijken.",
        "In het centrum en richting het station staan **rijwoningen en burgerhuizen** uit de negentiende en twintigste eeuw. Daar gaat het meestal om een nieuwe badkamer, een keuken of een gerenoveerd gelijkvloers. Een kelder onder zo'n huis blijft in de winter koud, en onder 15 °C werkt een condensdroger merkbaar trager.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur met hoge ruimtes**: 110 liter per dag en een bereik tot ongeveer 600 m³, afgestemd op het volume onder een hoevedak." },
      { key: "teddh30", waarom: "Een stal met stenen muren is in de winter ijskoud. Deze kachel van 30 kW brengt de ruimte boven 15 °C, zodat de droger rendeert. **Hij vraagt 400 V**; vraag na of de hoeve die aansluiting heeft." },
      { key: "ttv4500", waarom: "Langs een dikke wand van natuursteen blijft een laag vochtige lucht hangen. **Deze ventilator zet ze in beweging**, zodat de droger het vocht kan opnemen." },
      { key: "ttk350", waarom: "Voor een rijwoning in het centrum met nieuw pleisterwerk: 70 liter per dag en een bereik tot ongeveer 400 m³, op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Ciney: over de E411, voorbij Namen",
      alinea:
        "We rijden **over de ring rond Brussel en de E411** tot voorbij Namen, samen ongeveer anderhalf uur. In Wallonië leveren we **op afspraak**: u kiest bij de reservatie een leverdatum en wij bevestigen het uur. Ligt de hoeve aan een veldweg of op een erf met kasseien, meld dat dan. De technieker neemt een steekkar mee en zet de toestellen per ruimte op hun plaats.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: drie uur heen en terug",
      alinea:
        "Wie zelf naar ons magazijn rijdt, is vanuit Ciney **ongeveer drie uur onderweg**, heen en terug samen. Voor één droger loont dat zelden. Bij een levering plaatst de technieker de toestellen en doet hij meteen de vochtmeting.",
    },
    buren: ["hamois", "assesse", "yvoir", "dinant"],
    faq: [
      {
        q: "We bouwen een oude Condrozische stal om tot woning. Hoeveel drogers hebben we nodig?",
        a: "Dat hangt af van het volume en het aantal ruimtes, niet alleen van de vloeroppervlakte. Een stal heeft vaak hoge plafonds, dus rekenen we in kubieke meter. Geef de afmetingen door bij de reservatie, dan stellen we een combinatie van droger, ventilator en eventueel kachel voor.",
      },
      {
        q: "Waarom droogt een hoeve met stenen muren zo traag?",
        a: "De muren zijn dik en koud. Het vocht uit nieuw pleisterwerk en metselmortel trekt erin en komt er maar langzaam weer uit, vooral als de ruimte niet verwarmd is. Warmte en luchtbeweging versnellen dat. Reken bij een volledige hoeverenovatie eerder op weken dan op dagen.",
      },
      {
        q: "Heeft een hoeve in de Condroz genoeg stroom voor een bouwkachel?",
        a: "Vaak wel, want veel hoeves hebben nog een driefasige aansluiting uit hun landbouwtijd. Vraag het voor de reservatie na bij de eigenaar of uw elektricien. De kachels vragen 400 V. Ontbreekt die, dan kiezen we een adsorptiedroger, die ook in de kou werkt.",
      },
      {
        q: "Leveren jullie ook in Chevetogne, Leignon en Achêne?",
        a: "Ja, die dorpen horen bij Ciney en vallen in dezelfde levering. Ligt uw adres buiten de dorpskern aan een smalle landweg, zeg dat dan vooraf. Zo weet de technieker waar hij met de bestelwagen terechtkan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hamois",
    title: "Bouwdroger huren Hamois, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hamois? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hamois",
    kicker: "Provincie Namen · dorpen op het Condrozisch plateau",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Hamois is **een landelijke gemeente in het noorden van de Condroz**, tussen Namen en Ciney. Ze bestaat uit dorpen: Hamois, Natoye, Emptinne, Schaltin, Achet, Mohiville en Scy. Tussen de dorpen liggen akkers, kleine bossen en verspreide hoeves.",
      "Door de nabijheid van Namen komen er **nieuwe bewoners** bij, en tussen de oude kernen verschenen **verkavelingen met vrijstaande woningen**. In Hamois liggen dus nieuwbouwwerven naast renovaties van oude stenen huizen. Vanuit Aartselaar zijn we er in bijna anderhalf uur.",
    ],
    bouw: {
      kop: "Nieuwbouw tussen de velden en oude huizen in steen",
      alineas: [
        "In **een nieuwe woning** brengen chape, pleisterwerk en metselwerk samen honderden liters water binnen. Laat u dat vanzelf verdampen, dan schuift de start van de vloerder of de schilder op, vooral in een natte herfst. **Een droger op het juiste formaat** houdt de planning haalbaar.",
        "In de dorpskernen staan **oudere huizen in zandsteen en kalksteen**, vaak met een kelder onder een deel van de woning. Bij een renovatie komt het vocht van twee kanten: uit het nieuwe pleisterwerk en uit de koude, oude muur. De technieker meet bij de start, zodat u na het drogen ziet wat er overblijft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**De vaste keuze voor een nieuwbouwwoning op een kavel**: 70 liter per dag en een bereik tot ongeveer 400 m³, voldoende voor een gelijkvloers met verse chape." },
      { key: "ttk650", waarom: "Voor een ruime vrijstaande woning met een open leefruimte en een groot volume: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "revolution", waarom: "**Voor een kelder onder een oud dorpshuis** die u niet kunt verwarmen: de adsorptiedroger neemt ook bij lage temperatuur vocht op." },
      { key: "radiaal2250", waarom: "Een verse chape droogt het traagst in de hoeken. Deze radiaalventilator blaast gericht over de vloer, zodat ze gelijkmatig droogt." },
    ],
    levering: {
      kop: "Leveren in Hamois: over Namen het plateau op",
      alinea:
        "We rijden **over Brussel en de E411 tot voorbij Namen** en dan het plateau op naar uw dorp, samen bijna anderhalf uur. U kiest bij de reservatie een leverdatum, en omdat Hamois in Wallonië ligt, spreken we het uur **op afspraak** af. De technieker plaatst de toestellen, stelt ze in en toont waar het water heen kan als er nog geen afvoer is.",
    },
    afhalen: {
      kop: "Afhalen vanuit Hamois: haalbaar, maar een lange rit",
      alinea:
        "Naar ons afhaalpunt in Aartselaar en terug bent u **bijna drie uur onderweg**. Moet u toch naar Antwerpen of Brussel, dan kan het passen. Anders is levering de rustigere keuze: de technieker zet de toestellen in de juiste ruimte.",
    },
    buren: ["ciney", "havelange", "ohey", "assesse"],
    faq: [
      {
        q: "Wanneer mag de vloerder beginnen op een chape in een nieuwbouw?",
        a: "Dat beslist de vloerder op basis van een meting van het restvocht in de chape. Met een droger is die wachttijd korter dan wanneer de chape vanzelf droogt. Bij het ophalen meet onze technieker opnieuw, zodat u de vloerder een concreet cijfer kunt geven.",
      },
      {
        q: "Waar loopt het water heen als er nog geen afvoer is?",
        a: "In een woning in aanbouw is de afvoer vaak nog niet aangesloten. De droger vangt het water dan op in een reservoir dat u regelmatig leegmaakt, of de technieker legt een slang naar een plek waar het weg kan. Meld bij de reservatie of er al een afvoer is.",
      },
      {
        q: "Rijden jullie ook naar Natoye, Emptinne en Schaltin?",
        a: "Ja, alle dorpen van Hamois vallen in dezelfde levering. Ligt uw werf op een nieuwe verkaveling zonder straatnaambord, geef dan een duidelijke omschrijving of een locatie mee. Dan vindt de technieker de kavel zonder zoeken.",
      },
      {
        q: "Mijn kelder in een oud dorpshuis is altijd vochtig. Lost een droger dat op?",
        a: "Een droger haalt vocht uit de lucht en uit de muren. Dringt er na elke regenperiode opnieuw water binnen, dan komt het vocht terug. Bij een renovatie helpt hij om het bouwvocht weg te krijgen, en de meting bij de start toont welk deel van het vocht structureel is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "havelange",
    title: "Bouwdroger huren Havelange, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Havelange? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Havelange",
    kicker: "Provincie Namen · de oostelijke Condroz",
    rit: { afstand: "circa 135 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Havelange ligt **in het oosten van de Condroz**, waar de provincie Namen aan die van Luik grenst. Het is **een uitgestrekte landbouwgemeente** met dorpen als Maffe, Méan, Barvaux-Condroz, Flostoy, Porcheresse en Verlée, verbonden door smalle landwegen.",
      "Wie hier verbouwt, werkt meestal **in een oud gebouw van steen**: een hoeve, een pastorie of een dorpshuis aan het kerkplein. Vanuit Aartselaar rijden we er in ongeveer anderhalf uur naartoe. Vragen in het Frans? Mail of bel ons gerust.",
    ],
    bouw: {
      kop: "Dikke muren, koude winters en een ruimte zonder verwarming",
      alineas: [
        "Op het plateau van de oostelijke Condroz **kan het in de winter fors vriezen**, en een woning in verbouwing heeft dan meestal nog geen werkende verwarming. **Onder 15 °C verliest een condensdroger rendement**, en in een onverwarmd stenen huis haalt u die temperatuur in januari zelden. Een bouwkachel of een adsorptiedroger maakt dan het verschil.",
        "Veel huizen hebben **een gelijkvloers op volle grond** of een oude tegelvloer zonder isolatie. Komt daar een geïsoleerde vloer met chape in, dan zit het meeste water in die nieuwe laag, terwijl de muren eromheen koud en vochtig blijven. Droog dan ruimte per ruimte met de deuren dicht, in plaats van het hele huis tegelijk.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een winterwerf zonder verwarming**: de adsorptiedroger werkt met een droogmiddel en blijft ook in een koude stenen ruimte vocht opnemen." },
      { key: "teddh20", waarom: "Voor een afgesloten ruimte die op temperatuur moet: 20 kW, zodat de droger ernaast weer rendeert. De kachel vraagt een 400 V-aansluiting." },
      { key: "ttk350", waarom: "Voor een dorpshuis of pastorie waar u per verdieping werkt: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "**Op een nieuwe chape in een oud huis** brengt deze ventilator de lucht in beweging, zodat de vochtige laag boven de vloer niet blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Havelange: tot op het plateau tegen Luik",
      alinea:
        "We rijden over de E411 tot voorbij Namen en daarna nog een stuk over landwegen, samen **ongeveer anderhalf uur**. Daarom **combineren we de rit met andere leveringen in de streek**. U kiest bij de reservatie een leverdatum; het uur van de levering leggen we in Wallonië op afspraak vast.",
    },
    afhalen: {
      kop: "Afhalen vanuit Havelange: reken op een halve dag",
      alinea:
        "Heen en terug naar Aartselaar bent u **ongeveer drie uur onderweg**. Voor één toestel loont dat zelden. Bij een levering meet de technieker hoe koud de ruimte is en kiest hij ter plaatse tussen kachel en adsorptiedroger. Wie afhaalt, moet dat vooraf zelf inschatten.",
    },
    buren: ["hamois", "ohey", "somme-leuze"],
    faq: [
      {
        q: "Werkt een bouwdroger in een onverwarmde hoeve in de winter?",
        a: "Een condensdroger werkt dan wel, maar traag: onder 15 °C daalt zijn rendement sterk. In een koude stenen ruimte zetten we daarom een bouwkachel naast de droger, of we kiezen een adsorptiedroger, die ook bij lage temperatuur blijft drogen.",
      },
      {
        q: "Is een levering in een afgelegen dorp als Méan of Porcheresse mogelijk?",
        a: "Ja, alle dorpen van Havelange vallen in onze levering. De landwegen zijn smal, dus geef bij de reservatie door of een bestelwagen tot aan het huis kan en of er plaats is om even stil te staan tijdens het uitladen.",
      },
      {
        q: "Moet ik het hele huis tegelijk drogen?",
        a: "Nee, in een groot stenen huis is dat minder efficiënt. Werk liever per zone: sluit de ruimte met de nieuwe chape of het verse pleisterwerk af en droog daar. Zo gaat de energie naar de plek waar het water zit.",
      },
      {
        q: "Hoe ver ligt Havelange van jullie magazijn?",
        a: "Ongeveer 135 kilometer, of anderhalf uur rijden via Brussel en de E411. Het is een van de langere ritten in de provincie Namen. Daarom combineren we leveringen in de Condroz en spreken we het levermoment met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "somme-leuze",
    title: "Bouwdroger huren Somme-Leuze, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Somme-Leuze? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Somme-Leuze",
    kicker: "Provincie Namen · tussen Condroz en Famenne",
    rit: { afstand: "circa 145 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Somme-Leuze ligt **op de overgang van de Condroz naar de Famenne**, in het oosten van de provincie Namen. Bij de gemeente horen Baillonville, Bonsin, Heure, Hogne, Nettinne, Noiseux, Sinsin en Waillet, dorpen tussen akkers, weiden en bossen.",
      "In het noorden ziet u nog de Condrozische ruggen en dalen. Naar het zuiden toe wordt het land vlakker en **de bodem zwaarder**: daar begint de Famenne. **Noiseux** ligt in de smalle vallei van de Ourthe. Vanuit Aartselaar rijden we er in ruim anderhalf uur naartoe.",
    ],
    bouw: {
      kop: "Zware grond, een rivier en tweede verblijven in het groen",
      alineas: [
        "**De Famenne heeft een kleiige, slecht doorlatende bodem.** Regenwater zakt er traag weg, waardoor een kelder of een vloer op volle grond lang nat blijft. Wie hier renoveert of een nieuwe vloer giet, droogt dus het aanmaakwater tegen een vochtige ondergrond in. Een meting bij de start geeft dan houvast.",
        "Langs de Ourthe en in de bosrijke delen staan **vakantiewoningen en tweede verblijven**. Ze staan de hele winter leeg en onverwarmd, en in het voorjaar ruiken ze muf. Laat u **een droger enkele weken draaien** voor het seizoen begint, dan verdwijnt het vocht uit muren, matrassen en kasten voor er schimmel komt.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een vakantiewoning die de hele winter leeg stond**: de adsorptiedroger droogt ook in een koude ruimte, zonder dat u eerst moet stoken." },
      { key: "ttk350", waarom: "Voor een renovatie op de zware grond van de Famenne: 70 liter per dag en een bereik tot ongeveer 400 m³, voldoende voor een gelijkvloers." },
      { key: "radiaal2250", waarom: "**Op een vloer boven natte grond** blaast deze radiaalventilator gericht over het oppervlak en in de hoeken, waar het vocht het langst blijft." },
      { key: "ttk170", waarom: "Voor een chalet of een kleine vakantiewoning: compact, 0,75 kW op een standaard stopcontact en makkelijk in de wagen te zetten." },
    ],
    levering: {
      kop: "Leveren in Somme-Leuze: een verre rit, goed gepland",
      alinea:
        "We rijden over de E411 tot voorbij Namen en dan nog een flink stuk richting Marche, samen **ruim anderhalf uur**. Daarom **plannen we de leveringen hier per streek**. U kiest bij de reservatie een leverdatum, en het uur spreken we op afspraak af. Bent u zelf niet in de vakantiewoning, regel dan vooraf hoe de technieker binnenkomt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar loont vanuit Somme-Leuze zelden",
      alinea:
        "Heen en terug naar ons afhaalpunt is **ruim drie uur rijden**. Woont u in Vlaanderen en hebt u hier een tweede verblijf, dan kan afhalen wel passen: u neemt het toestel mee op weg naar het weekend. Vervoer een droger altijd rechtop.",
    },
    buren: ["havelange", "ciney", "rochefort"],
    faq: [
      {
        q: "Onze vakantiewoning ruikt muf na de winter. Helpt een droger?",
        a: "Ja, als het gaat om vocht dat zich in een gesloten, onverwarmde woning heeft opgestapeld. Laat de droger enkele weken draaien met ramen en deuren dicht. Een adsorptiedroger werkt ook als het binnen nog koud is. Schimmel die al op de muren zit, moet u apart behandelen.",
      },
      {
        q: "Kan ik een droger huren als ik zelf niet ter plaatse ben?",
        a: "Dat kan, op voorwaarde dat de technieker binnen kan en er stroom is. Spreek bij de reservatie af hoe hij toegang krijgt, bijvoorbeeld via een buur of een sleutelkastje. Het ophalen verloopt op dezelfde manier.",
      },
      {
        q: "Waarom blijft een kelder in de Famenne zo lang nat?",
        a: "De bodem is er kleiig en laat water slecht door. Na een natte periode blijft het water rond de kelder staan en trekt het vocht door de muren. Een droger haalt bouwvocht en opgestapeld vocht weg, maar lost een structureel waterprobleem niet op.",
      },
      {
        q: "Leveren jullie ook in Noiseux aan de Ourthe?",
        a: "Ja, Noiseux hoort bij Somme-Leuze en valt in dezelfde levering. In de vallei zijn de wegen smal en soms steil. Vermeld daarom bij de reservatie of de bestelwagen tot aan de woning kan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rochefort",
    title: "Bouwdroger huren Rochefort, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Rochefort? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Rochefort",
    kicker: "Provincie Namen · Famenne, Lesse en Lomme",
    rit: { afstand: "circa 155 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Rochefort ligt **in de Famenne, aan de Lomme**. Buiten de streek kent men de stad van **de grotten van Han** in Han-sur-Lesse en van **de abdij van Saint-Remy**, waar de trappisten het Rochefort-bier brouwen. Bij de gemeente horen ook Jemelle, Éprave, Lessive, Wavreille en Villers-sur-Lesse.",
      "De grotten liggen in **een strook kalksteen**, waar de Lesse deels onder de grond verdwijnt. Rondom ligt **de zware, kleiige bodem van de Famenne**, en zowel de Lesse als de Lomme kan na hevige regen buiten haar oevers treden. Onze bestelwagen is er vanuit Aartselaar in ruim anderhalf uur.",
    ],
    bouw: {
      kop: "Woningen aan het water en op kleigrond",
      alineas: [
        "**Langs de Lomme in het centrum en langs de Lesse in Han** staan oudere stenen woningen dicht bij het water. Na wateroverlast moet zo'n gelijkvloers of kelder grondig drogen. Haal eerst het water en het slib weg: **een droger is bedoeld voor het vocht in muren en vloer**, niet voor water dat nog op de grond staat.",
        "Rochefort leeft voor een groot deel van **het toerisme**, met hotels, gastenkamers en vakantiewoningen. Uitbaters renoveren meestal **buiten het seizoen**, en dan moet een kamer droog zijn voor de eerste gasten komen. Op de kleigrond van de Famenne droogt een vloer of kelder bovendien trager dan op zand.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na wateroverlast aan de Lomme of de Lesse**: met 110 liter per dag haalt hij het meeste vocht uit een gelijkvloers voor het diep in de muren trekt." },
      { key: "radiaal2250", waarom: "Voor een kelder of vloer die onder water stond: de radiaalventilator blaast gericht over de vloer en in de hoeken, waar het water het langst blijft." },
      { key: "ttk170", waarom: "**Voor een gastenkamer die tussen twee seizoenen wordt opgeknapt**: compact en op een standaard stopcontact." },
      { key: "ttk350", waarom: "Voor een woning op de Famenne-klei met een nieuwe chape of nieuw pleisterwerk: 70 liter per dag en een bereik tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Rochefort: de E411 tot in de Famenne",
      alinea:
        "Rochefort ligt **vlak bij de E411**, waardoor de rit voorspelbaar is: ruim anderhalf uur vanuit Aartselaar. U kiest bij de reservatie een leverdatum, en het uur van de plaatsing spreken we op afspraak met u af. Na wateroverlast **meldt u best hoe hoog het water stond**, zodat de technieker in één keer de juiste toestellen meebrengt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Rochefort: ruim drie uur rijden",
      alinea:
        "Naar Aartselaar en terug bent u **ruim drie uur onderweg**. Voor een uitbater die toch naar Antwerpen of Brussel moet, kan het passen. Na wateroverlast is levering de betere keuze: u blijft ter plaatse en de technieker meet meteen hoe nat de muren zijn.",
    },
    buren: ["ciney", "houyet", "beauraing", "somme-leuze"],
    faq: [
      {
        q: "Ons huis aan de Lomme had water binnen. Wanneer kan de droger erin?",
        a: "Zodra het staande water en het slib weg zijn, ook als muren en vloer nog doornat zijn. Hoe sneller u begint, hoe minder vocht diep in het metselwerk trekt. Vermeld bij de reservatie hoe hoog het water stond, dan stellen we de juiste combinatie samen.",
      },
      {
        q: "We renoveren gastenkamers buiten het seizoen. Hoe plannen we het drogen?",
        a: "Plan het drogen in tussen de pleisterwerker en de schilder. Eén droger per kamer of per verdieping, met de deuren dicht, werkt het snelst. Bij het ophalen meet de technieker het restvocht, zodat u weet of de schilder kan beginnen.",
      },
      {
        q: "Leveren jullie ook in Han-sur-Lesse en Jemelle?",
        a: "Ja, beide horen bij Rochefort en vallen in dezelfde levering, net als Éprave, Wavreille en de andere dorpen. In Han is het tijdens het toeristische seizoen druk, dus geef een plek door waar de bestelwagen even kan stilstaan.",
      },
      {
        q: "Moet de elektriciteit nagekeken worden na wateroverlast?",
        a: "Ja, als stopcontacten of de verdeelkast onder water stonden. Laat een elektricien de installatie controleren voor u de toestellen aansluit. Een droger en een ventilator draaien dagenlang onafgebroken, en dat vraagt een veilige, droge aansluiting.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gedinne",
    title: "Bouwdroger huren Gedinne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gedinne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gedinne",
    kicker: "Provincie Namen · de hoge Ardennen tegen Frankrijk",
    rit: { afstand: "circa 185 km", tijd: "ongeveer twee uur" },
    intro: [
      "Gedinne ligt **in de Ardennen, in het uiterste zuiden van de provincie Namen**, tegen de Franse grens. Op het grondgebied ligt **de Croix-Scaille**, het hoogste punt van de provincie. Bij de gemeente horen dorpen als Louette-Saint-Pierre, Bourseigne-Vieille, Willerzie, Rienne en Vencimont, verspreid tussen uitgestrekte bossen.",
      "De streek is dunbevolkt en bosrijk, en veel mensen hebben er **een tweede verblijf of vakantiewoning**. In de dorpen staan oude huizen in **schist met leistenen daken**. Vanuit Aartselaar zijn we er in ongeveer twee uur.",
    ],
    bouw: {
      kop: "Koude winters, leistenen huizen en woningen die maanden leeg staan",
      alineas: [
        "Op deze hoogte zijn **de winters langer en natter** dan in Vlaanderen. Een vakantiewoning die van november tot Pasen gesloten blijft, koelt volledig af, en het vocht slaat neer op koude muren, in kasten en in textiel. In het voorjaar ruikt het huis muf en soms verschijnen er vlekken. **Laat een droger een paar weken draaien** voor het seizoen begint.",
        "De oude huizen hebben **dikke muren van schist** die traag opwarmen. Bij een renovatie komt er nieuw pleisterwerk of een nieuwe vloer in een huis dat koud blijft. **Onder 15 °C verliest een condensdroger rendement.** De technieker bekijkt daarom bij de plaatsing of er een kachel bij moet, of dat een adsorptiedroger de betere keuze is.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**De droger voor een tweede verblijf na de winter**: hij werkt met een droogmiddel en neemt ook in een ijskoude woning vocht op." },
      { key: "ttk170", waarom: "Voor een kleine vakantiewoning of chalet: compact, 0,75 kW op een standaard stopcontact en makkelijk in een kamer te plaatsen." },
      { key: "teddh20", waarom: "**Voor een renovatie in een koud stenen huis**: de kachel brengt de ruimte op temperatuur, zodat de droger rendeert. Ze vraagt 400 V; vraag vooraf na of die er is." },
      { key: "ttv4500", waarom: "Langs een koude muur van schist blijft vochtige lucht hangen. Deze ventilator houdt de lucht in beweging, ook achter kasten en in hoeken." },
    ],
    levering: {
      kop: "Leveren in Gedinne: een van onze verste ritten",
      alinea:
        "Gedinne ligt **aan de rand van ons werkgebied**: ongeveer twee uur rijden, over Brussel en Namen naar het zuiden. Daarom **combineren we leveringen in de Ardennen**. U kiest bij de reservatie een leverdatum, en het precieze moment spreken we op afspraak af. Bent u zelf niet ter plaatse, regel dan vooraf hoe de technieker binnenkomt.",
    },
    afhalen: {
      kop: "Afhalen: interessant als u vanuit Vlaanderen komt",
      alinea:
        "Vanuit Gedinne bent u heen en terug naar ons afhaalpunt **ongeveer vier uur onderweg**, en dat loont niet. Woont u in de buurt van Antwerpen en hebt u hier een tweede verblijf, dan ligt afhalen meer voor de hand: u laadt het toestel in op weg naar het weekend en vervoert het rechtop.",
    },
    buren: ["beauraing", "bievre", "vresse-sur-semois"],
    faq: [
      {
        q: "Hoe lang laat ik een droger draaien in een vakantiewoning na de winter?",
        a: "Meestal twee tot drie weken, afhankelijk van de grootte en van hoe vochtig het huis is. Houd ramen en deuren dicht en zet kasten en lades open, zodat ook het textiel droogt. Bij het ophalen meet de technieker, zodat u voor volgend jaar een richtpunt hebt.",
      },
      {
        q: "Leveren jullie tot in Gedinne?",
        a: "Ja, al is het een van onze verste ritten, ongeveer twee uur vanuit Aartselaar. Daarom plannen we de leveringen in de Ardennen samen. U kiest een leverdatum bij de reservatie, en we spreken het uur van de levering met u af.",
      },
      {
        q: "Werkt een condensdroger in een onverwarmd huis op de Ardense hoogte?",
        a: "Hij werkt, maar onder 15 °C neemt hij veel minder water op. In een koud huis zetten we daarom liever een adsorptiedroger, die met een droogmiddel werkt en ook bij lage temperatuur rendeert. Kunt u de ruimte verwarmen, dan volstaat een condensdroger met een kachel.",
      },
      {
        q: "Wat als er in de woning geen 400 V is?",
        a: "Dan vallen de bouwkachels af, want die vragen krachtstroom. In veel vakantiewoningen ontbreekt die aansluiting. De adsorptiedroger en de condensdrogers werken op een standaard stopcontact, dus daarmee stellen we een opstelling samen die past bij wat er is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bievre",
    title: "Bouwdroger huren Bièvre, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bièvre? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bièvre",
    kicker: "Provincie Namen · bosdorpen op het Ardens plateau",
    rit: { afstand: "circa 185 km", tijd: "ongeveer twee uur" },
    intro: [
      "Bièvre is **een bosrijke gemeente in de Ardennen**, in het zuiden van de provincie Namen, tegen de provincie Luxemburg. Bij de gemeente horen Graide, Naomé, Gros-Fays, Petit-Fays, Oizy, Cornimont, Baillamont, Bellefontaine en Monceau-en-Ardenne: kleine dorpen op open plekken in het bos.",
      "De gemeente is **dunbevolkt**. Wie hier bouwt, verbouwt meestal een oud huis, en veel woningen zijn **vakantiehuizen of tweede verblijven** voor de zomer en de weekends. Vanuit Aartselaar rijden we er in ongeveer twee uur naartoe. Vragen in het Frans? Mail of bel ons gerust.",
    ],
    bouw: {
      kop: "Leisteen, bos en huizen die in de winter dicht blijven",
      alineas: [
        "De oude huizen zijn **opgetrokken in schist en zandsteen**, met **daken van leisteen** en kleine ramen. Die muren nemen veel vocht op en geven het traag af. Een huis **midden in het bos** droogt bovendien minder goed uit dan een huis op een open plek, omdat er meer schaduw is en de lucht vochtiger blijft.",
        "Een vakantiewoning die **van de herfst tot het voorjaar dicht blijft**, staat maandenlang koud en onverlucht. Op de koudste muren vormt zich condens, en dat ziet u aan **muffe kasten en vlekken** achter de meubels. Laat de droger draaien voor de eerste gasten komen, dan verdwijnt dat vocht voor er schimmel groeit.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een huis dat maanden dicht stond**: de adsorptiedroger neemt ook in een koude, onverwarmde woning vocht op." },
      { key: "ttk170", waarom: "Voor een kleine vakantiewoning: compact, 0,75 kW op een standaard stopcontact en makkelijk van kamer naar kamer te verplaatsen." },
      { key: "ttk350", waarom: "**Voor de renovatie van een oud dorpshuis** met nieuw pleisterwerk of een nieuwe chape: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Achter meubels en in hoeken tegen een koude muur blijft vocht hangen. Deze radiaalventilator blaast er gericht droge lucht naartoe." },
    ],
    levering: {
      kop: "Leveren in Bièvre: ver, maar mogelijk",
      alinea:
        "Bièvre ligt **ongeveer twee uur rijden** van ons magazijn, over Brussel, Namen en de E411. Het is een van onze langste ritten, en we **combineren hem met andere adressen in de Ardennen**. Bij de reservatie kiest u een leverdatum; het uur spreken we op afspraak af. Is het huis onbewoond, meld dan hoe de technieker binnenkomt en waar hij stroom vindt.",
    },
    afhalen: {
      kop: "Afhalen: alleen als u toch uit Vlaanderen komt",
      alinea:
        "Vanuit Bièvre naar Aartselaar en terug is **ongeveer vier uur rijden**. Hebt u hier een tweede verblijf en woont u in Vlaanderen, dan neemt u de droger beter onderweg mee. Vervoer hem rechtop.",
    },
    buren: ["gedinne", "vresse-sur-semois"],
    faq: [
      {
        q: "Waarom wordt een vakantiehuis in het bos zo vochtig?",
        a: "Het staat maandenlang koud en gesloten in een omgeving waar de lucht vochtig blijft. Het vocht slaat neer op de koudste plekken: buitenmuren, de wand achter meubels en de binnenkant van kasten. Zonder verwarming en verluchting hoopt het zich op tot het voorjaar.",
      },
      {
        q: "Kan een droger draaien terwijl ik er niet ben?",
        a: "Ja. Met een slang naar een afvoer valt de droger niet stil wanneer het reservoir vol is. Is er geen afvoer in de buurt, dan moet iemand het reservoir geregeld leegmaken. Bespreek dat bij de reservatie, dan stelt de technieker de droger daarop in.",
      },
      {
        q: "Leveren jullie in Graide, Naomé en de andere dorpen van Bièvre?",
        a: "Ja, alle deelgemeenten vallen in onze levering. De wegen tussen de dorpen lopen door het bos en zijn soms smal. Geef bij de reservatie door hoe het huis bereikbaar is en of de bestelwagen er kan parkeren.",
      },
      {
        q: "Helpt een droger tegen schimmel in een leistenen huis?",
        a: "Hij neemt de oorzaak weg: het vocht in de lucht en in de muren. Schimmel die er al zit, moet u apart reinigen. Daarna voorkomt een droge woning nieuwe vlekken, vooral als u na het drogen regelmatig verlucht.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vresse-sur-semois",
    title: "Bouwdroger huren Vresse-sur-Semois, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vresse-sur-Semois? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vresse-sur-Semois",
    kicker: "Provincie Namen · de vallei van de Semois",
    rit: { afstand: "circa 205 km", tijd: "ruim twee uur" },
    intro: [
      "Vresse-sur-Semois ligt **in de diepe, kronkelende vallei van de Semois**, in de zuidelijkste hoek van de provincie Namen, tegen Frankrijk. Bij de gemeente horen Alle, Bohan, Membre, Mouzaive, Laforêt, Orchimont, Sugny en Pussemange.",
      "De vallei leefde lang van **de tabaksteelt**, en in de dorpen staan nog houten **droogschuren voor tabak**. Vandaag draait de streek vooral op **toerisme**, met kajakken, wandelen en veel vakantiewoningen, campings en tweede verblijven langs het water. Vanuit Aartselaar rijden we er in ruim twee uur naartoe.",
    ],
    bouw: {
      kop: "Huizen aan de rivier, op de helling en die de winter leeg doorkomen",
      alineas: [
        "**Langs de Semois** staan huizen vlak bij het water, in een vallei waar mist en vocht na zonsondergang lang blijven hangen. Na hoog water moet een gelijkvloers of kelder grondig drogen. **Ruim eerst het water en het slib op** en zet daarna de droger, want die haalt het vocht uit muren en vloer.",
        "Daarnaast blijven veel **vakantiewoningen** de hele winter dicht en koud. In het voorjaar **ruiken ze muf**, en textiel, matrassen en kasten zitten vol vocht. Een oud huis **in schist met een leistenen dak** houdt dat vocht lang vast. Laat enkele weken voor het seizoen een droger draaien met ramen en deuren dicht, dan is de woning klaar voor gasten.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een vakantiehuis dat de winter onverwarmd doorkwam**: de adsorptiedroger blijft ook in een koude woning vocht opnemen." },
      { key: "ttk650", waarom: "**Na hoog water in een gelijkvloers aan de Semois**: 110 liter per dag, zodat het meeste vocht weg is voor het diep in de muren trekt." },
      { key: "radiaal2250", waarom: "Voor een vloer die onder water stond: de radiaalventilator blaast gericht over het oppervlak en in de hoeken, waar het vocht het langst zit." },
      { key: "ttk170", waarom: "Voor een kleine gîte of een studio aan het water: compact, 0,75 kW en op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Vresse-sur-Semois: onze verste hoek",
      alinea:
        "Vresse-sur-Semois is **een van de verste adressen waar we leveren**: ruim twee uur vanuit Aartselaar, met op het einde de bochtige wegen de vallei in. Daarom **combineren we de ritten naar de Ardennen**. U kiest bij de reservatie een leverdatum, en het uur leggen we op afspraak vast. Meld na wateroverlast hoe hoog het water stond, zodat alles in één rit meekomt.",
    },
    afhalen: {
      kop: "Afhalen loont alleen op weg naar uw tweede verblijf",
      alinea:
        "Vanuit de Semoisvallei naar Aartselaar en terug is **ruim vier uur rijden**. Voor één droger doet u dat niet. Woont u in de Antwerpse regio en hebt u hier een vakantiewoning, dan neemt u het toestel mee in de koffer en vervoert u het rechtop.",
    },
    buren: ["bievre", "gedinne"],
    faq: [
      {
        q: "Onze gîte aan de Semois moet klaar zijn voor de eerste gasten. Wanneer beginnen we met drogen?",
        a: "Begin twee tot drie weken voor de eerste aankomst, en vroeger als het huis na een natte winter erg vochtig is. Laat de droger draaien met deuren en ramen dicht en kasten en lades open. Bij het ophalen meet de technieker hoe droog de muren zijn.",
      },
      {
        q: "Het water van de Semois stond in ons gelijkvloers. Wat eerst?",
        a: "Ruim eerst het water en het slib op, en laat de elektriciteit nakijken als die onder water stond. Begin daarna zo snel mogelijk met drogen, zodat het vocht niet diep in muren en vloer trekt. Geef bij de reservatie door hoe hoog het water kwam, dan brengen we de juiste toestellen mee.",
      },
      {
        q: "Leveren jullie ook in Alle, Bohan, Membre en Laforêt?",
        a: "Ja, alle dorpen van Vresse-sur-Semois vallen in onze levering. De wegen in de vallei zijn smal en bochtig. Meld daarom of de bestelwagen tot aan het huis kan, of dat de technieker het laatste stuk met een steekkar moet afleggen.",
      },
      {
        q: "Hoe lang duurt de rit van Aartselaar naar de Semoisvallei?",
        a: "Ruim twee uur, via Brussel, Namen en de E411, met op het einde een stuk over kronkelende wegen. Het is een van onze verste ritten. Daarom plannen we leveringen in de Ardennen samen en leggen we het levermoment vooraf met u vast.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "philippeville",
    title: "Bouwdroger huren Philippeville, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Philippeville? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Philippeville",
    kicker: "Provincie Namen · de vestingstad in de Fagne",
    rit: { afstand: "circa 125 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Philippeville werd in de zestiende eeuw **als vesting** aangelegd en kreeg de naam van Filips II. Het **stervormige stratenplan** is gebleven: vanaf het centrale plein lopen de straten naar de plek van de oude bastions. Vanuit Aartselaar rijden we er **ongeveer anderhalf uur** over.",
      "Rond de stad ligt een rij dorpen, onder meer **Jamagne, Sautour, Romedenne, Villers-le-Gambon en Franchimont**. Ze liggen in **de Fagne**, een open streek met weiden, bosjes en **hoeves in natuursteen**. Veel van die hoeves worden vandaag tot woning verbouwd.",
    ],
    bouw: {
      kop: "Stenen huizen binnen de vesting, hoeves op natte grond",
      alineas: [
        "In de oude kern staan de huizen **dicht op elkaar**, met dikke muren en vaak **een kelder of kamer die half onder het maaiveld ligt**. Nieuwe pleister op **koude natuursteen of baksteen** droogt traag. Laat de droger daarom een paar weken draaien, met ramen en deuren dicht.",
        "In de dorpen houdt de **zware, kleiige grond van de Fagne** het water lang vast. Na een natte winter blijft de bodem rond een hoeve verzadigd, en een **nieuwe chape** in een omgebouwde stal droogt dan trager dan op zandgrond. **De technieker meet bij de plaatsing** hoeveel vocht er in vloer en muren zit.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijhuis binnen de vesting** dat per verdieping vernieuwd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor **een hoeve of stal in de Fagne** die een woning wordt, met nieuwe chape over een groot gelijkvloers: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "revolution", waarom: "Voor **een half ingegraven kelder onder een stadshuis**, die ook in de zomer koel blijft. Deze adsorptiedroger neemt ook bij lage temperaturen vocht op." },
      { key: "ttv4500", waarom: "Langs een dikke natuurstenen muur blijft vochtige lucht hangen. Deze ventilator (4 500 m³/u) houdt de lucht in beweging, zodat de muur zijn vocht blijft afgeven." },
    ],
    levering: {
      kop: "Leveren in Philippeville: over Charleroi en de N5",
      alinea:
        "We rijden **over de Brusselse ring en langs Charleroi, en dan via de N5 naar het zuiden**, ongeveer anderhalf uur. U kiest bij de reservatie een **leverdatum**; het precieze uur spreken we met u af, want in Wallonië leveren we op afspraak. In de vesting staan de straten vaak vol geparkeerde wagens. Laat ons weten **waar de bestelwagen kan stoppen**.",
    },
    afhalen: {
      kop: "Zelf afhalen is vanuit Philippeville een lange rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ongeveer anderhalf uur** rijden. Voor afhalen en terugbrengen rijdt u die rit vier keer. **Laten leveren is hier meestal de betere keuze**: de technieker plaatst de toestellen en meet bij de start het vocht.",
    },
    buren: ["walcourt", "florennes", "cerfontaine", "doische", "viroinval"],
    faq: [
      {
        q: "Mijn huis staat binnen de oude vesting. Kan een droger in een kamer onder het maaiveld?",
        a: "Ja. Voor een ruimte die deels onder de grond ligt en koel blijft, kiezen we meestal een adsorptiedroger, omdat een condensdroger onder 15 °C aan rendement verliest. De technieker kijkt ook of er water van buiten binnenkomt, want dat lost een droger niet op.",
      },
      {
        q: "Waarom droogt een chape in een hoeve in de Fagne zo traag?",
        a: "De kleiige grond eronder blijft na regen lang nat, en een oude stal heeft dikke, koude stenen muren. Een grote droger met de deuren dicht en een ventilator laag over de vloer haalt in die omstandigheden het meeste vocht weg.",
      },
      {
        q: "Leveren jullie ook in Jamagne, Sautour of Villers-le-Gambon?",
        a: "Ja, in alle dorpen van de gemeente Philippeville. Geef bij de reservatie het volledige adres en uw leverdatum door. Wij bellen u daarna om het uur van de levering af te spreken.",
      },
      {
        q: "Hoe weet ik of de muren van mijn stenen woning droog genoeg zijn om te schilderen?",
        a: "Door te meten. Een natuurstenen muur kan aan de oppervlakte droog aanvoelen terwijl er dieper nog water zit. De technieker meet bij de plaatsing en bij het ophalen. Met die cijfers beslist u samen met uw schilder wanneer hij kan beginnen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "walcourt",
    title: "Bouwdroger huren Walcourt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Walcourt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Walcourt",
    kicker: "Provincie Namen · de basiliek boven de Eau d'Heure",
    rit: { afstand: "circa 115 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Het oude Walcourt ligt **op een heuvel boven de Eau d'Heure**. Bovenaan staat de **basiliek Sint-Materne**, die u van ver ziet liggen. Walcourt is een van de plaatsen met een **mars van Entre-Sambre-et-Meuse**, een folkloristische stoet die elk jaar door de straten trekt.",
      "Tot de gemeente horen ook **Thy-le-Château, Yves-Gomezée, Berzée, Laneffe, Tarcienne en Somzée**. In de kern lopen **steile straatjes**, op het plateau staan **verspreide hoeves**. Vanuit Aartselaar bent u er met de wagen **bijna anderhalf uur** onderweg.",
    ],
    bouw: {
      kop: "Huizen tegen de heuvel en woningen in het rivierdal",
      alineas: [
        "Rond de basiliek staan de huizen **op een helling**, soms met de achtergevel half in de grond. In een kamer aan de bergkant zit dan **aarde tegen de muur**. Na een renovatie wilt u weten of het vocht uit de nieuwe pleister komt of uit de helling. **De technieker meet het** bij de plaatsing en zegt u wat een droger daar kan doen.",
        "Lager, **in het dal van de Eau d'Heure**, staan oudere woningen dicht bij het water en vaak **zonder vochtkering**. Op het plateau worden **stenen hoeves** verbouwd tot woning, met een nieuwe vloer en veel pleisterwerk in een groot volume. Daar zetten we een groot toestel samen met een ventilator, zodat de chape klaar raakt voor de vloerder.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning op de heuvel rond de basiliek** die kamer per kamer vernieuwd wordt: 70 liter per dag, op een standaard stopcontact (1,1 kW)." },
      { key: "ttk650", waarom: "Voor **een verbouwde hoeve op het plateau** rond Laneffe of Somzée, met chape over het hele gelijkvloers: 110 liter per dag." },
      { key: "radiaal2250", waarom: "Voor **een vloer in het dal die nat bleef na hoog water**: deze radiaalventilator blaast gericht over de vloer en tot in de hoeken." },
      { key: "teddh30", waarom: "Een onverwarmd huis aan de rivier blijft in de winter koud. Deze bouwkachel van 30 kW (400 V) warmt het eerst op, zodat de droger rendement haalt." },
    ],
    levering: {
      kop: "Leveren in Walcourt: via Charleroi en het dal van de Eau d'Heure",
      alinea:
        "We rijden **over de ring rond Brussel en langs Charleroi verder naar het zuiden**, bijna anderhalf uur. Bij de reservatie kiest u een **leverdatum**. Het uur spreken we daarna met u af: in Wallonië leveren we op afspraak. Liggen de toestellen achter **een steil of smal straatje** naar de basiliek, meld het dan, zodat de technieker een steekkar meeneemt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: twee keer heen en terug",
      alinea:
        "Ons afhaalpunt ligt op **bijna anderhalf uur** van Walcourt. Afhalen en terugbrengen kost u samen bijna zes uur in de wagen. **Laten leveren** ligt hier meer voor de hand: de technieker plaatst de toestellen, stelt ze in en meet de muren bij de start.",
    },
    buren: ["philippeville", "florennes", "cerfontaine", "gerpinnes"],
    faq: [
      {
        q: "Mijn huis ligt tegen de heuvel van de basiliek. Is het vocht bouwvocht of komt het uit de grond?",
        a: "De technieker meet het bij de plaatsing en opnieuw bij het ophalen. Daalt het vochtgehalte in de muur gestaag, dan gaat het om bouwvocht en doet de droger zijn werk. Komt het na elke regenbui terug, dan dringt er water van buiten binnen en is eerst een ingreep aan de muur nodig.",
      },
      {
        q: "Komen jullie ook in Thy-le-Château, Berzée of Yves-Gomezée?",
        a: "Ja, in alle deelgemeenten van Walcourt. Geef bij de reservatie uw volledige adres en de gewenste leverdatum door. Wij nemen daarna contact op om het uur af te spreken en te vragen waar de bestelwagen kan staan.",
      },
      {
        q: "Hoeveel drogers heb ik nodig om een verbouwde hoeve te drogen?",
        a: "Dat hangt af van het volume en van wat er nat is. Voor een groot gelijkvloers met verse chape volstaat vaak één grote droger met een ventilator, met de deuren dicht. Werden ook de verdiepingen gepleisterd, dan komt er per verdieping een toestel bij.",
      },
      {
        q: "Kan een bouwdroger draaien in een woning die nog niet verwarmd is?",
        a: "Ja, maar een condensdroger werkt onder ongeveer 15 °C duidelijk minder goed. In een koud huis zetten we er een elektrische bouwkachel bij, zodat de ruimte eerst opwarmt. In een koele kelder kiezen we eerder een adsorptiedroger, die minder van de temperatuur afhangt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "florennes",
    title: "Bouwdroger huren Florennes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Florennes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Florennes",
    kicker: "Provincie Namen · het plateau tussen Samber en Maas",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Florennes ligt **midden in Entre-Sambre-et-Meuse**, op het plateau tussen de Samber en de Maas. De meeste Belgen kennen de naam van **de militaire vliegbasis**, maar de stad is veel ouder en heeft een **kasteel** in haar centrum.",
      "Rond de kern liggen landelijke dorpen als **Morialmé, Hemptinne, Flavion, Rosée, Corenne en Saint-Aubin**, met **akkers, weiden en stenen hoeves**. Langs de invalswegen staan recentere woningen. Vanuit Aartselaar rijden we er in **bijna anderhalf uur** naartoe.",
    ],
    bouw: {
      kop: "Hoeves in breuksteen en nieuwbouw op het open plateau",
      alineas: [
        "De oudere gebouwen zijn opgetrokken **in natuursteen uit de streek**: lage hoeves, schuren en dorpshuizen met **dikke muren** en een gelijkvloers op de volle grond. Wie zo'n gebouw tot woning ombouwt, legt **isolatie en een nieuwe chape** en pleistert de binnenmuren. Al dat water moet weg voordat er een vloer of verf op kan.",
        "Op het open plateau waait het harder en is het **kouder** dan in de dalen. Een nieuwbouw die in de winter onder dak komt, blijft binnen vaak koud, en dan vordert de chape nauwelijks. **Warm de ruimte eerst op en droog daarna**: met een bouwkachel erbij haalt een condensdroger zijn volle capaciteit.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde schuur of hoeve** met een groot gelijkvloers en nieuwe chape: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor **een nieuwbouwwoning langs de invalswegen**: 70 liter per dag, genoeg voor een gelijkvloers met verse chape of een verdieping met nieuw pleisterwerk." },
      { key: "teddh30", waarom: "**Voor een winterwerf op het plateau**: deze kachel van 30 kW op krachtstroom brengt een koude nieuwbouw boven 15 °C, waar de droger goed werkt." },
      { key: "ttv4500", waarom: "Langs een dikke wand van breuksteen houdt deze ventilator de lucht in beweging, zodat er geen laag vochtige lucht tegen de muur blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Florennes: langs Charleroi naar het plateau",
      alinea:
        "De rit gaat **over de ring rond Brussel en langs Charleroi** naar het zuiden. U kiest een **leverdatum** bij de reservatie, en wij bellen om het uur af te spreken, zoals bij elke levering in Wallonië. Staat de hoeve aan **een onverharde oprit of achter een erf**, vermeld dat dan. De technieker neemt dan het juiste materiaal mee.",
    },
    afhalen: {
      kop: "Afhalen vanuit Florennes kost u een halve dag",
      alinea:
        "Aartselaar ligt op **bijna anderhalf uur** van Florennes. Een toestel ophalen en later terugbrengen betekent die rit vier keer, met een zware droger in de koffer. **Laten leveren is hier eenvoudiger**, en de technieker plaatst de toestellen meteen op de juiste plek.",
    },
    buren: ["philippeville", "walcourt", "mettet"],
    faq: [
      {
        q: "Ik bouw in de winter op het plateau. Hoe krijg ik de chape op tijd droog?",
        a: "Pak eerst de kou aan. In een onverwarmde nieuwbouw onder 15 °C haalt een condensdroger maar een deel van zijn capaciteit. Met een elektrische bouwkachel erbij en de ramen dicht werkt hij volop, en een ventilator laag over de vloer versnelt het drogen.",
      },
      {
        q: "Leveren jullie ook in Morialmé, Flavion of Rosée?",
        a: "Ja, in elk dorp van de gemeente Florennes. Meld bij de reservatie of het om een hoeve met een lange oprit of een erf gaat. Dan weet de technieker hoe hij tot aan de deur rijdt en hoe hij de toestellen binnen krijgt.",
      },
      {
        q: "Hoe lang moet een bouwdroger draaien in een omgebouwde stal?",
        a: "Reken op weken, niet op dagen. Een stal met dikke stenen muren en een nieuwe chape bevat veel water, en natuursteen geeft dat traag af. De technieker meet bij de start en bij het ophalen, zodat u ziet hoeveel het vochtgehalte gezakt is.",
      },
      {
        q: "Zie ik vooraf wat de levering tot in Florennes kost?",
        a: "Ja. Bij de reservatie ziet u de huur van de toestellen en de kosten van levering en ophaling voordat u bevestigt. Zo staat er achteraf niets onverwachts op de factuur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cerfontaine",
    title: "Bouwdroger huren Cerfontaine, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Cerfontaine? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Cerfontaine",
    kicker: "Provincie Namen · aan de meren van de Eau d'Heure",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Een deel van **de meren van de Eau d'Heure** ligt in Cerfontaine; de rest hoort bij Froidchapelle in Henegouwen. Sinds de aanleg van de stuwdammen, waaronder die van **de Plate Taille**, kwamen er in deze landbouwstreek **vakantiewoningen en recreatie** bij.",
      "De gemeente bestaat uit **Cerfontaine, Daussois, Senzeille, Silenrieux, Soumoy en Villers-Deux-Églises**. Het zijn dorpen in **de Fagne**, met stenen boerderijen, dorpshuizen langs de hoofdweg en dichter bij het water **recentere woningen en tweede verblijven**. Vanuit Aartselaar rijden we er **ongeveer anderhalf uur** over.",
    ],
    bouw: {
      kop: "Tweede verblijven bij het water, hoeves op zware grond",
      alineas: [
        "Een vakantiewoning die **de hele winter dicht en onverwarmd** stond, is in het voorjaar vaak klam. De muren zijn koud, achter een kast zit schimmel en de kruipruimte ruikt muf. Wie dan renoveert of verkoopt, wil eerst **droge lucht en droge muren**. **De technieker meet** of het om opgehoopt vocht gaat of om een lek.",
        "De dorpen liggen op **de zware grond van de Fagne**, die water slecht doorlaat. Rond een stenen hoeve blijft de bodem in natte maanden verzadigd, en **een kelder of gelijkvloers zonder vochtkering** neemt dat vocht op. Komen er bij een verbouwing nog **nieuwe chape en pleisterwerk** bij, reken dan op een groot toestel dat enkele weken draait.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een vakantiehuis dat na de winter klam aanvoelt**: compact, 50 liter per dag, makkelijk van kamer naar kamer te verplaatsen." },
      { key: "ttk650", waarom: "Voor **een hoeve in de Fagne** die verbouwd wordt, met nieuwe chape over het gelijkvloers en pleisterwerk op de muren: 110 liter per dag." },
      { key: "revolution", waarom: "**Voor een koele kelder of kruipruimte op natte grond**: deze adsorptiedroger blijft vocht opnemen waar het voor een condensdroger te koud is." },
      { key: "teddh20", waarom: "Een tweede verblijf dat maanden onverwarmd stond, warmt deze kachel van 20 kW (400 V) eerst op, zodat de droger niet in de kou moet werken." },
    ],
    levering: {
      kop: "Leveren in Cerfontaine: tot bij het meer of in het dorp",
      alinea:
        "We rijden **langs Charleroi en dan naar het zuiden**, naar Cerfontaine of een van de deeldorpen. U kiest bij de reservatie een **leverdatum**; het uur leggen we samen vast, want in Wallonië leveren we op afspraak. Gaat het om een tweede verblijf en bent u zelf niet ter plaatse, **spreek dan af wie de deur opent**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: past zelden in een weekend aan het meer",
      alinea:
        "Ons afhaalpunt ligt op **ongeveer anderhalf uur** rijden. Rijdt u toch vanuit de Antwerpse regio naar uw vakantiewoning, dan kunt u één compact toestel zelf meenemen. Voor een verbouwing met meer toestellen **raden we levering aan**, want de opstelling bepaalt mee hoe snel het droogt.",
    },
    buren: ["philippeville", "walcourt", "froidchapelle", "couvin"],
    faq: [
      {
        q: "Mijn vakantiehuis bij de meren is na de winter klam. Wat helpt?",
        a: "Eerst verwarmen en dan drogen, met ramen en deuren dicht. Een compacte droger per verdieping haalt het vocht uit de lucht en uit de oppervlakte van de muren. Komt de klamheid na enkele weken terug, dan is er een bron zoals een lek of opstijgend vocht, en die lost drogen niet op.",
      },
      {
        q: "Ik ben niet ter plaatse. Kunnen jullie toch leveren in mijn tweede verblijf?",
        a: "Ja, als iemand de deur opent en de technieker binnenlaat. Dat mag een buur of uw aannemer zijn. Geef bij de reservatie zijn naam en telefoonnummer door, dan spreken we het uur van de levering met hem af.",
      },
      {
        q: "Komen jullie ook naar Silenrieux, Daussois of Villers-Deux-Églises?",
        a: "Ja, naar alle dorpen van Cerfontaine en naar de woningen rond de meren. Vermeld het volledige adres, want een gps vindt niet elke vakantiewoning aan de meren. Dan bekijken we de route vooraf.",
      },
      {
        q: "Waarom blijft mijn kelder in de Fagne zo lang nat?",
        a: "De zware ondergrond laat regenwater slecht zakken. Rond het huis blijft de grond daardoor lang verzadigd, en een kelder zonder goede waterkering neemt dat vocht op. Een droger haalt het bouwvocht weg, maar voor water dat blijft binnenkomen is een ingreep aan de muur nodig.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "couvin",
    title: "Bouwdroger huren Couvin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Couvin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Couvin",
    kicker: "Provincie Namen · aan de Eau Noire",
    rit: { afstand: "circa 145 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Couvin ligt **aan de Eau Noire**, waar de rivier zich door een kalkrots snijdt. In de rotsen bij de stad zitten **grotten**, en bij Petigny stroomt de rivier deels onder de grond door **de grotten van Neptunus**. Zulke grotten zijn typisch voor **de Calestienne**, de smalle kalkstrook die hier van west naar oost loopt.",
      "In het noorden van de gemeente ligt **Mariembourg**, ooit een vesting van Maria van Hongarije, met Frasnes en Boussu-en-Fagne in **de Fagne**. Naar het zuiden worden de dorpen kleiner en het bos dichter: **Pesche, Brûly en Cul-des-Sarts** liggen op de rand van **de Ardennen**, tegen de Franse grens. Vanuit Aartselaar bent u er **ruim anderhalf uur** onderweg.",
    ],
    bouw: {
      kop: "Drie bodems in één gemeente: klei, kalk en schiefer",
      alineas: [
        "In de stad en langs **de Eau Noire** staan oudere huizen dicht bij het water, met **kelders in de rots of tegen de helling**. Kalksteen lijkt droog, maar **water zoekt zijn weg door de spleten** en kan na zware regen een muur op een onverwachte plek nat maken. Na een renovatie meet de technieker of het vocht van de werken komt of van buiten.",
        "Rond Mariembourg houdt **zware klei** het water vast. In de Ardense dorpen is het klimaat koeler en vochtiger, en staan **woningen in schiefer en natuursteen** met dikke, koude muren. Zo'n huis droogt na een renovatie trager dan een woning in Vlaanderen. In het voor- en najaar maakt **een bouwkachel naast de droger** een groot verschil.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kelder in de rots onder een huis aan de Eau Noire**: die blijft het hele jaar koel, en deze adsorptiedroger werkt ook in de kou." },
      { key: "ttk350", waarom: "Voor **een woning in Couvin of Mariembourg** die vernieuwd wordt: 70 liter per dag op een standaard stopcontact, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "**Voor een stenen huis in de Ardense dorpen**, dat binnen lang koud blijft: deze kachel van 30 kW (400 V) brengt de ruimte op een temperatuur waarbij drogen vlot gaat." },
      { key: "ttv4500", waarom: "Langs een dikke wand van schiefer of kalksteen blaast deze ventilator de vochtige lucht weg, zodat de muur zijn vocht blijft afgeven." },
    ],
    levering: {
      kop: "Leveren in Couvin: de N5 naar het zuiden, tot in de bosdorpen",
      alinea:
        "Couvin ligt **in het uiterste zuiden van de provincie**: over Brussel en Charleroi, en dan de N5 tot aan de Eau Noire. U kiest bij de reservatie een **leverdatum**, en daarna bellen we u voor een afspraak, zoals overal in Wallonië. Woont u **in een bosdorp aan een smalle weg**, geef dat dan door, zodat de technieker weet hoe ver de bestelwagen raakt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is vanuit Couvin geen optie",
      alinea:
        "Van Couvin naar ons afhaalpunt is het **ruim anderhalf uur rijden**, enkele rit. Voor afhalen en terugbrengen zit u dus ruim zes uur in de wagen. **Laat ons leveren**: de technieker plaatst de toestellen, stelt ze in en meet bij de start hoe nat de muren zijn.",
    },
    buren: ["viroinval", "cerfontaine", "chimay"],
    faq: [
      {
        q: "Mijn kelder in Couvin is in de rots uitgehouwen. Kan die droog worden?",
        a: "Een adsorptiedroger haalt er het bouwvocht en het vocht van een natte periode grotendeels uit, ook in de kou. Kalksteen laat wel water door langs spleten, dus zo droog als een woonkamer wordt zo'n kelder zelden. De technieker meet bij de plaatsing en zegt u wat haalbaar is.",
      },
      {
        q: "Leveren jullie tot in Brûly, Pesche of Cul-des-Sarts?",
        a: "Ja, ook in de dorpen tegen de Franse grens. Ze liggen verder van de N5 en soms aan smalle boswegen. Geef daarom bij de reservatie het precieze adres door, en vermeld of een bestelwagen er moeilijk kan komen.",
      },
      {
        q: "Hoe droog ik een huis in schiefer dat lang leeg stond?",
        a: "Eerst opwarmen, dan drogen. Een leegstaand stenen huis is binnen vaak kouder dan buiten, en onder 15 °C werkt een condensdroger slecht. Met een kachel erbij, de ramen dicht en een droger per verdieping zakt het vocht gestaag. Reken op enkele weken.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Volgt een Franstalige aannemer of buur de werf op, geef dan bij de reservatie zijn naam en telefoonnummer door, zodat we hem kunnen bereiken.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "viroinval",
    title: "Bouwdroger huren Viroinval, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Viroinval? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Viroinval",
    kicker: "Provincie Namen · de vallei van de Viroin",
    rit: { afstand: "circa 150 km", tijd: "bijna twee uur" },
    intro: [
      "Viroinval is genoemd naar **de Viroin**, de rivier die bij Nismes ontstaat waar **de Eau Noire en de Eau Blanche** samenvloeien. De vallei snijdt door **de Calestienne**, en de kalkheuvels met droge graslanden, hier 'tiennes' genoemd, zijn een bekend natuurgebied. Bij Nismes ligt **de Fondry des Chiens**, een diepe kloof in de kalksteen.",
      "De gemeente telt acht dorpen: **Nismes, Dourbes, Olloy-sur-Viroin, Vierves-sur-Viroin, Treignes, Mazée, Le Mesnil en Oignies-en-Thiérache**. Ze zijn gebouwd **in grijze steen**, langs de rivier en op de flanken. Rond Oignies begint het bos van **de Ardennen**. Vanuit Aartselaar rijden we er **bijna twee uur** over.",
    ],
    bouw: {
      kop: "Dorpshuizen aan de rivier en op de kalkflank",
      alineas: [
        "Langs de Viroin staan **oude huizen dicht bij het water**, vaak met een gelijkvloers op de volle grond en **muren van kalksteen** die na een natte winter lang koud en vochtig blijven. Na een renovatie met nieuw pleisterwerk of een nieuwe vloer droogt zo'n huis traag. **De technieker meet bij de start** hoeveel water er in vloer en muren zit.",
        "Op de flanken staan huizen **tegen de helling**, waar regenwater door de kalk en het puin naar beneden loopt. Een muur aan de bergkant kan daardoor nat worden zonder dat er binnen iets mis is. **Een droger haalt bouwvocht weg, maar houdt toestromend water niet tegen.** Bij de plaatsing kijken we welke van de twee het is.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis in Nismes of Olloy** dat vernieuwd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een koude kamer of kelder tegen de kalkflank**: deze adsorptiedroger blijft werken waar het voor een condensdroger te koud is." },
      { key: "radiaal2250", waarom: "**Voor een gelijkvloers aan de Viroin dat onder water stond**: deze radiaalventilator blaast gericht over de vloer en in de hoeken, waar het water het langst blijft." },
      { key: "teddh20", waarom: "Een huis in kalksteen dat maanden koud stond, warmt deze bouwkachel van 20 kW eerst op, zodat het drogen niet stilvalt. Hij vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Viroinval: tot in de dorpen langs de rivier",
      alinea:
        "Viroinval is **een van onze verste adressen**: over Brussel en Charleroi en dan verder naar het zuiden tot in de vallei, bijna twee uur rijden. U kiest bij de reservatie een **leverdatum**, het uur maken we op afspraak. De dorpsstraten zijn **smal en bochtig**. Laat ons weten waar de bestelwagen kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen: een dagtrip naar Aartselaar",
      alinea:
        "Vanuit de vallei van de Viroin bent u heen en terug **bijna vier uur onderweg**, en bij het terugbrengen nog eens. Afhalen is daarom zelden zinvol. **Kies voor levering**: de technieker zet de toestellen meteen op de plek waar ze het meeste vocht wegnemen.",
    },
    buren: ["couvin", "doische", "philippeville"],
    faq: [
      {
        q: "Mijn huis aan de Viroin heeft een gelijkvloers op de volle grond. Helpt een droger?",
        a: "Voor het vocht van een renovatie of een natte periode wel. Zonder vochtkering trekt de grond altijd wat water op, dus zo droog als een nieuwbouw wordt zo'n vloer niet. De technieker meet bij de plaatsing en bij het ophalen, zodat u het verschil ziet.",
      },
      {
        q: "Leveren jullie in Treignes, Mazée en Oignies-en-Thiérache?",
        a: "Ja, in alle dorpen van Viroinval, ook die tegen de Franse grens en in het bos richting Oignies. Geef het volledige adres door, want sommige huizen liggen aan wegen waar een bestelwagen moeilijk keert. Dan bekijken we de route op voorhand.",
      },
      {
        q: "Waarom wordt de muur aan de bergkant nat na regen?",
        a: "Op een kalkflank loopt regenwater door de grond en de spleten naar beneden, en een muur tegen de helling vangt dat op. Dat is geen bouwvocht, en een droger houdt het niet tegen. Daalt de meting niet, dan is drainage of een waterkering aan de buitenkant nodig.",
      },
      {
        q: "Hoeveel weken duurt het om een oud stenen huis in de vallei te drogen?",
        a: "Na een grondige renovatie met nieuw pleisterwerk of chape rekent u op enkele weken, in de koude maanden langer. Kalksteen geeft zijn water traag af. Een kachel en een ventilator bij de droger versnellen het, en de metingen tonen wanneer de vloerder of schilder kan beginnen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "doische",
    title: "Bouwdroger huren Doische, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Doische? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Doische",
    kicker: "Provincie Namen · tegen de Franse grens",
    rit: { afstand: "circa 150 km", tijd: "bijna twee uur" },
    intro: [
      "Doische ligt **tegen de Franse grens**, met de Franse stad Givet vlak aan de overkant. Het is **een landelijke gemeente met kleine dorpen**, veel open ruimte tussen de kernen en geen grote steenwegen. Vanuit Aartselaar bent u er **bijna twee uur** onderweg.",
      "Tot de gemeente horen **Matagne-la-Grande, Matagne-la-Petite, Romerée, Gimnée, Niverlée, Soulme, Gochenée, Vodelée, Vaucelles en Agimont**. Ze liggen waar **de Fagne overgaat in de Calestienne**. De meeste gebouwen zijn opgetrokken **in grijze natuursteen**: hoeves rond een erf, schuren en dorpshuizen rond de kerk.",
    ],
    bouw: {
      kop: "Natuurstenen hoeves op klei en kalk",
      alineas: [
        "De typische woning is hier **een oude hoeve of een dorpshuis in kalksteen**, met muren van een halve meter dik en zelden een vochtkering. Bij een verbouwing komen er **binnenisolatie, een nieuwe vloer en veel pleisterwerk** tegen een muur die zelf nooit helemaal droog is. Dat vocht moet weg voordat de afwerking erop komt, anders zit het achter de isolatie opgesloten.",
        "De bodem verschilt per dorp. In het noorden houdt **de natte klei van de Fagne** het water rond het huis vast. Naar het zuiden komt **de kalk van de Calestienne** aan de oppervlakte; die laat water beter zakken, maar kan het via spleten naar een kelder leiden. **De technieker meet bij de plaatsing** of het vocht van de werken komt of uit de grond.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve rond een erf die een woning wordt**: 110 liter per dag, voor een groot volume met verse chape en pleisterwerk." },
      { key: "ttk350", waarom: "Voor **een dorpshuis in Romerée of Matagne** dat verdieping per verdieping wordt opgeknapt: 70 liter per dag op een standaard stopcontact." },
      { key: "ttv4500", waarom: "**Voor een kalksteenmuur van een halve meter dik**: deze ventilator houdt de lucht langs de muur in beweging, zodat het vocht uit de wand blijft komen." },
      { key: "teddh30", waarom: "Een stenen hoeve zonder verwarming blijft binnen lang koud. Deze kachel van 30 kW op krachtstroom brengt ze boven 15 °C, zodat de droger zijn werk kan doen." },
    ],
    levering: {
      kop: "Leveren in Doische: tot in de dorpen aan de grens",
      alinea:
        "Doische ligt **aan het einde van onze rit naar het zuiden**: over Brussel en Charleroi, langs Philippeville en dan over de landwegen naar de grens. U kiest bij de reservatie een **leverdatum**, en wij bellen om een uur af te spreken. Staat de hoeve achter een erf of aan een veldweg, **vermeld dat dan**, zodat de technieker weet hoe hij er komt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Doische te ver",
      alinea:
        "Een toestel ophalen in Aartselaar en het nadien terugbrengen betekent vanuit Doische **twee keer bijna vier uur in de wagen**. Dat weegt niet op tegen een levering. **De technieker brengt de toestellen tot in de juiste ruimte** en meet de muren bij de start.",
    },
    buren: ["philippeville", "viroinval", "hastiere"],
    faq: [
      {
        q: "Ik isoleer mijn natuurstenen hoeve aan de binnenkant. Moet de muur eerst droog?",
        a: "Ja. Vocht dat achter een binnenisolatie wordt opgesloten, kan er niet meer uit en leidt tot schimmel of schade aan de afwerking. Laat de muren en het nieuwe pleisterwerk eerst drogen en laat het vochtgehalte meten. Sluit pas daarna de isolatie.",
      },
      {
        q: "Komen jullie ook in Gochenée, Vodelée en Agimont?",
        a: "Ja, in elk dorp van de gemeente Doische, ook vlak tegen de Franse grens. Geef bij de reservatie het volledige adres door en meld of een bestelwagen moeilijk tot bij de woning raakt, want een gps stuurt op die landwegen soms een omweg uit.",
      },
      {
        q: "Werkt een droger in een hoeve met muren van een halve meter dik?",
        a: "Ja, maar het duurt langer. Een dikke stenen muur houdt veel water vast en geeft het traag af. Het snelst gaat het met een grote droger, de ramen dicht en een ventilator die langs de muur blaast. De metingen bij plaatsing en ophaling tonen hoeveel vocht er weg is.",
      },
      {
        q: "Kan de huur verlengd worden als de hoeve nog niet droog is?",
        a: "Ja. Toont de meting dat de muur of de chape nog niet droog genoeg is voor de volgende stap, neem dan contact met ons op. We spreken een verlenging af en de toestellen blijven staan tot het vochtgehalte goed zit.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
