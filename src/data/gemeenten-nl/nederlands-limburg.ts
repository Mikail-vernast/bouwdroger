import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "venlo",
    title: "Bouwdroger huren Venlo, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Venlo? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Venlo",
    kicker: "Nederlands Limburg · stad aan beide oevers van de Maas",
    rit: { afstand: "circa 160 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Venlo ligt **aan beide oevers van de Maas**, vlak bij de Duitse grens. De oude binnenstad met het **renaissancestadhuis** ligt op de oostoever, Blerick op de westoever. Langs de snelwegen staan veel distributiecentra: Venlo is een belangrijk **logistiek knooppunt**. Vanuit Aartselaar bent u er in ruim anderhalf uur.",
      "Bij de gemeente horen ook **Tegelen**, met zijn verleden in kleiwaren en dakpannen, en **Steyl**, bekend om de missiekloosters aan de Maas. In het noorden liggen **Arcen, Lomm en Velden**, dorpen tussen de rivier en de bossen langs de grens.",
    ],
    bouw: {
      kop: "Van een pand aan de kade tot een rijwoning in Blerick",
      alineas: [
        "In de binnenstad staan **smalle, diepe panden** met een winkel beneden en een woning erboven. Wie zo'n bovenwoning opnieuw indeelt, met **gipsplaatwanden, stucwerk en een nieuwe dekvloer**, brengt veel water in een ruimte met weinig ramen. Zonder droger blijft dat vocht er weken hangen.",
        "Dichter bij de rivier ligt de grond **laag en kleiig**. Een oudere woning heeft er vaak een kruipruimte of kelder die **koud en vochtig** blijft. Bij een renovatie in Blerick of Tegelen kijkt de technicus daarom ook onder de vloer: boven een natte kruipruimte blijft een woonkamer niet lang droog.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een bovenwoning in de binnenstad** met nieuw stucwerk en een dekvloer: 70 liter per dag op een standaard stopcontact." },
      { key: "ttk650", waarom: "Voor een **grote verbouwing of een vrijstaand huis** in Arcen of Velden, waar meerdere ruimtes tegelijk moeten drogen." },
      { key: "revolution", waarom: "**Voor de koude kelder of kruipruimte** van een ouder huis bij de Maas. Deze adsorptiedroger werkt ook waar een condensdroger stilvalt." },
      { key: "ttv4500", waarom: "In een diep pand met ramen alleen aan de voorgevel zet hij **de lucht achterin in beweging**, zodat de hele verdieping even snel droogt." },
    ],
    levering: {
      kop: "Leveren in Venlo: over de E34 en de A67",
      alinea:
        "Vanuit Aartselaar rijden we in ruim anderhalf uur **over de E34 langs Eindhoven en de A67** naar Venlo. U kiest een leverdatum bij de boeking en wij **bevestigen de leverdag samen met u**, zodat we de rit kunnen combineren met andere adressen in Noord-Limburg. De technicus plaatst de toestellen, **meet de vochtigheid** en legt de afvoerslang.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: vanuit Venlo ruim drie uur heen en terug",
      alinea:
        "Een enkele rit naar ons magazijn duurt ruim anderhalf uur, dus heen en terug bent u **ruim drie uur onderweg**. Dat loont alleen als u toch bij Antwerpen moet zijn. Voor de meeste klussen in Venlo is **laten leveren** de betere keuze, met plaatsing en meting erbij.",
    },
    buren: ["beesel", "peel-en-maas", "horst-aan-de-maas", "bergen-limburg"],
    faq: [
      {
        q: "Leveren jullie vanuit België ook in Venlo?",
        a: "Ja. Ons magazijn staat in Aartselaar bij Antwerpen, en Venlo ligt via de E34 en de A67 binnen bereik. We stemmen de leverdag met u af en plannen de rit zo dat de technicus de tijd heeft om alles goed op te stellen.",
      },
      {
        q: "Kan een bouwdroger in een bovenwoning boven een winkel draaien?",
        a: "Ja, als de afvoer geregeld is. De droger vangt zijn water op in een tank of loost het via een slang in een afvoer of gootsteen. We spreken vooraf af waar die slang heen gaat, zodat er niets naar de winkel beneden lekt.",
      },
      {
        q: "Mijn huis in Blerick heeft een vochtige kruipruimte. Helpt een droger daar?",
        a: "Voor vocht dat na een verbouwing of een lekkage in de kruipruimte achterblijft, wel. Komt er steeds opnieuw grondwater binnen, dan lost drogen het niet op en moet eerst de oorzaak weg. Met een vochtmeting ziet de technicus welk van de twee het is.",
      },
      {
        q: "Hoe weet ik vooraf wat de huur naar Venlo kost?",
        a: "U krijgt vooraf een offerte waarin de huur per dag, de levering en de ophaling apart staan. Zo weet u voor de start wat u betaalt, en ziet u ook wat een langere of kortere droogperiode kost.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "venray",
    title: "Bouwdroger huren Venray, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Venray? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Venray",
    kicker: "Nederlands Limburg · stad met kerkdorpen tussen Peel en Maas",
    rit: { afstand: "circa 170 km", tijd: "bijna twee uur" },
    intro: [
      "Venray ligt in het noorden van Limburg, **tussen de Peel en de Maas**. Rond de stad liggen **kerkdorpen** als Oostrum, Oirlo, Merselo, Ysselsteyn en Vredepeel aan de kant van de Peel, en **Wanssum, Geijsteren en Blitterswijck** aan de Maas. Bij Ysselsteyn ligt de **Duitse militaire begraafplaats**.",
      "Het buitengebied is **agrarisch** gebleven, met boerderijen en bedrijfshallen, terwijl Venray zelf gegroeid is met nieuwe woonwijken. De klussen lopen daardoor uiteen: van een nieuwbouwwoning die moet uitdrogen tot een **verbouwde boerderij**. Vanuit Aartselaar rijden we er bijna twee uur over.",
    ],
    bouw: {
      kop: "Nieuwbouwwijken in de kern, boerderijen in de dorpen",
      alineas: [
        "In de nieuwe wijken van Venray volgen dekvloer, stucwerk en tegelwerk elkaar snel op. In die fase zitten er **honderden liters water** in vloer en wanden. Wie dan te vroeg parket legt of schildert, krijgt **opstaande naden en bladderende verf**.",
        "Een boerderij die woning wordt, heeft **dikke muren en een grote open ruimte** onder het dak. De lucht staat er stil en oude stenen geven hun water traag af. Bij zo'n verbouwing zetten we een **grote droger met een ventilator** en, in de winter, een kachel om de ruimte op temperatuur te brengen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een van de wijken van Venray**: 70 liter per dag om dekvloer en stucwerk op tijd droog te krijgen." },
      { key: "ttk650", waarom: "**Voor een verbouwde boerderij** met een groot volume onder het dak: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttv4500", waarom: "In een open schuur of deel staat de lucht stil. Deze ventilator **verspreidt de droge lucht** tot in de hoeken." },
      { key: "teddh30", waarom: "Brengt een onverwarmde boerderij in de winter **eerst op temperatuur**. Let op: deze kachel van 30 kW vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Venray: via Eindhoven naar de Peel",
      alinea:
        "We rijden **over de E34 en de A67** richting Venlo en dan over de A73 naar het noorden, samen bijna twee uur. Een vaste termijn beloven we niet: u kiest een leverdatum bij de boeking en **we stemmen die met u af**, zodat de rit past bij andere adressen in Noord-Limburg. Laat bij een boerderij vooraf weten **waar de bestelwagen kan staan**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Venray: bijna vier uur heen en terug",
      alinea:
        "Naar Aartselaar en terug bent u **bijna vier uur onderweg**, file rond Antwerpen niet meegerekend. Afhalen is dus zelden de moeite. Laat ons leveren: de technicus zet de toestellen op de juiste plek en **meet bij de start** hoe nat vloer en muren zijn.",
    },
    buren: ["horst-aan-de-maas", "bergen-limburg", "land-van-cuijk", "deurne-nb"],
    faq: [
      {
        q: "Wanneer mag ik parket leggen op een nieuwe dekvloer in Venray?",
        a: "Pas als de dekvloer het vochtgehalte haalt dat de leverancier van uw vloer voorschrijft. Dat meet de vloerlegger. Met een droger, gesloten ramen en een stabiele temperatuur bereikt u die waarde merkbaar sneller dan met alleen ventileren.",
      },
      {
        q: "Werkt een bouwdroger ook in een grote boerderij of schuur?",
        a: "Ja, als de ruimte afgesloten kan worden. Een open schuur met tocht laat steeds nieuwe vochtige buitenlucht binnen. We raden dan aan de ruimte af te schermen met folie of deuren, en rekenen het volume na voordat we het aantal toestellen kiezen.",
      },
      {
        q: "Leveren jullie ook in kerkdorpen als Ysselsteyn of Blitterswijck?",
        a: "Ja, in de hele gemeente Venray, ook in de dorpen aan de Peel en aan de Maas. Geef bij de boeking het volledige adres en de toegang door, vooral bij een erf achter een hek of een woning aan een smalle landweg.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een nieuwbouwwoning?",
        a: "Voor een eengezinswoning volstaan vaak een of twee grote drogers, met de binnendeuren open en de ramen dicht. Bij een grotere woning of in een natte winter adviseren we meer. De technicus bekijkt het ter plaatse en past de opstelling zo nodig aan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "horst-aan-de-maas",
    title: "Bouwdroger huren Horst aan de Maas, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Horst aan de Maas? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Horst aan de Maas",
    kicker: "Nederlands Limburg · tuinbouw tussen Peel en Maas",
    rit: { afstand: "circa 165 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Horst aan de Maas is een **plattelandsgemeente met veel dorpen**, onder meer Horst, Sevenum, Grubbenvorst, America, Hegelsom, Meterik, Lottum, Broekhuizen, Swolgen en Tienray. Lottum staat bekend als **rozendorp**, en bij Horst ligt de kasteelruïne **Huys ter Horst**.",
      "De streek is een belangrijke **tuinbouwregio**. Tussen de dorpen staan **kassen, loodsen en verwerkingsbedrijven** voor groente, asperges en sierteelt. Wie hier bouwt, zet vaak een woning naast een bedrijf of geeft een bedrijfsruimte een nieuwe functie. Vanuit Aartselaar is het ruim anderhalf uur rijden.",
    ],
    bouw: {
      kop: "Woningen op zandgrond en bedrijfsruimtes bij de kassen",
      alineas: [
        "Het grootste deel van de gemeente ligt op **zandgrond** richting de Peel. Het vocht bij een verbouwing komt hier vooral uit **het bouwwerk zelf**: een nieuwe dekvloer, vers stucwerk of een betonvloer in een aanbouw. Dat water moet eruit voordat u de vloer afwerkt.",
        "Een **loods of bedrijfshal** die kantoor, kantine of huisvesting wordt, vraagt een andere aanpak. Zo'n ruimte is groot, vaak slecht geïsoleerd en in de winter koud. Een droger werkt er alleen goed als de ruimte **afgesloten en op temperatuur** is. Dat bespreken we vooraf.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde loods of een groot kantoorgedeelte**: 110 liter per dag, voor een volume tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "**Voor een nieuwe woning of aanbouw** in een van de dorpen, waar dekvloer en stucwerk tegelijk moeten drogen. Werkt op een standaard stopcontact." },
      { key: "teddh30", waarom: "Brengt een **koude bedrijfsruimte in de winter** op temperatuur, zodat beton en dekvloer hun water afgeven. Hij vraagt krachtstroom (400 V)." },
      { key: "radiaal2250", waarom: "Voor **een natte hoek of vloerdeel** dat achterblijft: de radiaalventilator blaast gericht over dat ene stuk." },
    ],
    levering: {
      kop: "Leveren in Horst aan de Maas: via de A67 en de A73",
      alinea:
        "De rit loopt **over de E34 en de A67** naar Venlo en dan via de A73 naar Horst, samen ruim anderhalf uur. U kiest bij de boeking een leverdatum en **we leggen de leverdag samen vast**, waar het kan gecombineerd met andere ritten in de regio. Bij een bedrijfsruimte vragen we vooraf **waar we kunnen laden en lossen** en of er per droogzone een stopcontact is.",
    },
    afhalen: {
      kop: "Afhalen loont vanuit Horst zelden",
      alinea:
        "Aartselaar ligt op **ruim anderhalf uur rijden**, dus heen en terug kost u al gauw een halve dag. Moet u toch naar Antwerpen, dan kunt u afhalen. Voor een loods of een grote verbouwing **leveren we liever**, zodat de technicus de opstelling op de ruimte afstemt.",
    },
    buren: ["venlo", "venray", "peel-en-maas", "bergen-limburg"],
    faq: [
      {
        q: "Kan ik een bouwdroger huren voor een loods die kantoor wordt?",
        a: "Ja. Een loods is groot en vaak koud, dus we kijken eerst naar het volume en de temperatuur. Meestal combineren we een grote droger met een kachel, en schermen we het deel waar gewerkt wordt af van de rest van de hal.",
      },
      {
        q: "Werkt een bouwdroger in een koude ruimte zonder verwarming?",
        a: "Een condensdroger heeft een temperatuur boven ongeveer 15 °C nodig. In een koude ruimte zet u er een kachel bij, of kiest u een adsorptiedroger die ook bij lage temperaturen vocht opneemt. De technicus adviseert wat bij uw ruimte past.",
      },
      {
        q: "Mijn woning staat naast ons bedrijf in Sevenum. Kunnen jullie daar leveren?",
        a: "Ja, ook op een bedrijfserf buiten de dorpskern. Geef bij de boeking door via welke ingang de technicus moet komen en of er vrachtverkeer rijdt, dan plannen we het lossen op een rustig moment.",
      },
      {
        q: "Hoe lang moet een nieuwe aanbouw drogen voordat ik kan afwerken?",
        a: "Dat hangt af van de dikte van de vloer, het seizoen en de ventilatie. Een dekvloer heeft zonder hulp vaak weken nodig. Met een droger en gesloten ramen gaat het sneller, en een meting laat zien wanneer u verder kunt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "peel-en-maas",
    title: "Bouwdroger huren Peel en Maas, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Peel en Maas? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Peel en Maas",
    kicker: "Nederlands Limburg · van de Maasoever tot de Peel",
    rit: { afstand: "circa 155 km", tijd: "ruim anderhalf uur" },
    intro: [
      "De naam zegt waar de gemeente ligt: **tussen de Peel en de Maas**, ten westen van Venlo. **Panningen** is de grootste kern. Verder horen onder meer Helden, Maasbree, Beringe, Egchel, Grashoek, Koningslust, **Baarlo en Kessel** aan de Maas en **Meijel** aan de rand van de Peel bij de gemeente.",
      "Aan de rivierkant staan **kastelen en oude boerderijen**, zoals kasteel De Keverberg in Kessel. Naar het westen wordt het landschap open, met **tuinbouw, kassen en akkers** op wat ooit veen en heide was. Vanuit Aartselaar bent u er in ruim anderhalf uur.",
    ],
    bouw: {
      kop: "Rivierklei in Kessel en Baarlo, veengrond rond Meijel",
      alineas: [
        "Langs de Maas, in **Kessel en Baarlo**, staan oudere huizen op **kleigrond** die lang vochtig blijft. Bij een renovatie krijgt u er te maken met dikke muren zonder vochtkering en soms een kelder die na regen weer water trekt. Daar meten we eerst, en drogen we pas daarna.",
        "Rond **Meijel en Grashoek** lag vroeger **veen**. Ook in de nieuwe woningen daar en in Panningen en Helden komt het meeste vocht uit **de bouw zelf**: een betonvloer, een dekvloer, nieuw stucwerk. Dat water haalt een droger eruit, zolang de ramen dicht blijven.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een eengezinswoning in Panningen of Helden**: 70 liter per dag op een standaard stopcontact, genoeg voor een verdieping." },
      { key: "revolution", waarom: "**Voor een koude kelder in een oud huis aan de Maas**: deze adsorptiedroger blijft ook bij lage temperatuur vocht opnemen." },
      { key: "ttk170", waarom: "Voor **een badkamer of één kamer** die opnieuw gestuct is: 50 liter per dag, compact en makkelijk te verplaatsen." },
      { key: "ttv4500", waarom: "Langs **een dikke, koude muur** van een oude boerderij blaast hij de vochtige luchtlaag weg, zodat de droger er vat op krijgt." },
    ],
    levering: {
      kop: "Leveren in Peel en Maas: vlak naast de A67",
      alinea:
        "De **A67 loopt door de gemeente**, dus vanuit Aartselaar rijden we over de E34 langs Eindhoven in ruim anderhalf uur tot bij u. U kiest een leverdatum bij de boeking en **we spreken de leverdag met u af**, samen met andere adressen in de buurt. De technicus zet de toestellen op hun plek en **noteert de beginmeting**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Panningen: ruim drie uur heen en terug",
      alinea:
        "Naar Aartselaar en terug bent u **ruim drie uur onderweg**. Voor één kleine droger kan dat, als u toch in België bent. Voor de verbouwing van een heel huis spaart **levering met plaatsing** u die rit en een halve werkdag.",
    },
    buren: ["venlo", "horst-aan-de-maas", "beesel", "leudal"],
    faq: [
      {
        q: "Mijn huis aan de Maas in Kessel blijft vochtig. Is dat bouwvocht?",
        a: "Dat kan, maar het kan ook vocht van buitenaf zijn, zoals optrekkend vocht of een hoge grondwaterstand. Een droger haalt bouwvocht weg, geen water dat steeds opnieuw binnenkomt. De technicus meet bij de plaatsing waar het vocht vandaan komt.",
      },
      {
        q: "Kan ik een kleine droger huren voor alleen een badkamer?",
        a: "Ja. Voor een badkamer of één kamer volstaat een compacte droger. Houd de deur en het raam dicht, dan haalt hij het vocht uit het nieuwe stucwerk of tegelwerk zonder dat u de rest van het huis hoeft af te sluiten.",
      },
      {
        q: "Leveren jullie ook in Meijel en Grashoek, aan de kant van de Peel?",
        a: "Ja, in alle kernen van Peel en Maas. Meijel ligt wat verder van de snelweg, maar voor de planning maakt dat weinig uit. Geef bij de boeking het adres en de toegang door, dan houdt de technicus daar rekening mee.",
      },
      {
        q: "Hoe vaak moet ik de tank van de droger legen?",
        a: "Bij een natte verbouwing kan een tank meerdere keren per dag vol zijn. Daarom sluiten we de droger liever aan op een afvoerslang naar een gootsteen, putje of doucheafvoer, zodat hij zonder onderbreking doorwerkt terwijl u er niet bent.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beesel",
    title: "Bouwdroger huren Beesel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beesel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beesel",
    kicker: "Nederlands Limburg · de drakendorpen aan de Maas",
    rit: { afstand: "circa 165 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Beesel ligt **op de oostoever van de Maas**, tussen Venlo en Roermond, met de Duitse grens in de rug. De gemeente bestaat uit **Reuver, Beesel en Offenbeek**. Het dorp Beesel is bekend om het **Drakenfeest**, het openluchtspel over Sint-Joris en de draak.",
      "Reuver is de grootste kern, met woonwijken op de hogere grond tegen de bossen. Langs de Maas werd lang **klei** gewonnen en verwerkt tot **aardewerk, buizen en bouwmaterialen**. Vanuit Aartselaar rijden we ruim anderhalf uur naar Beesel.",
    ],
    bouw: {
      kop: "Kleigrond bij de rivier, zandgrond tegen de bossen",
      alineas: [
        "Dicht bij de Maas ligt de grond **lager en kleiiger**, en daar houden oudere huizen hun vocht langer vast. Een woning met een **kruipruimte op klei** blijft na een lekkage of een natte periode lang vochtig. U merkt dat aan een muffe geur in de kamers erboven.",
        "In Reuver en Offenbeek staan veel **eengezinswoningen** die een nieuwe keuken, badkamer of dekvloer krijgen. Daar gaat het vooral om **bouwvocht**. Een droger haalt dat er in enkele weken uit, als de ramen dicht blijven.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een eengezinswoning in Reuver** die een nieuwe dekvloer of stucwerk krijgt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een kruipruimte of kelder op kleigrond** bij de Maas, die koud blijft en waar een condensdroger traag werkt." },
      { key: "ttk170", waarom: "Voor **een nieuwe badkamer of keuken**: compact, en genoeg voor één ruimte met de deur dicht." },
      { key: "radiaal2250", waarom: "Voor **een nat stuk vloer na een lekkage**: de radiaalventilator blaast gericht over die ene plek." },
    ],
    levering: {
      kop: "Leveren in Beesel: via Venlo of via Roermond",
      alinea:
        "Naar Beesel rijden we **over de E34 en de A67 naar Venlo**, of door Belgisch Limburg richting Roermond. Beide routes duren ruim anderhalf uur. U kiest een leverdatum bij de boeking en **we bevestigen de leverdag in overleg**. Daarna plaatst de technicus de toestellen, regelt de afvoer en doet een **beginmeting**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Beesel: zelden de rit waard",
      alinea:
        "Heen en terug naar Aartselaar is **ruim drie uur rijden**. Afhalen is alleen een optie als u toch in de buurt van Antwerpen bent. Laat ons anders **leveren en ophalen**: wij rijden die afstand, u hoeft geen dag vrij te nemen.",
    },
    buren: ["venlo", "roermond", "peel-en-maas"],
    faq: [
      {
        q: "Er hangt een muffe geur in mijn huis in Beesel. Komt dat uit de kruipruimte?",
        a: "Bij woningen op kleigrond dicht bij de Maas is dat vaak zo. Vochtige lucht uit de kruipruimte trekt door kieren in de vloer naar boven. De technicus meet de vochtigheid onder en boven de vloer en zegt u of drogen daar zin heeft.",
      },
      {
        q: "Kan ik een droger huren voor een kruipruimte?",
        a: "Ja, al vraagt het een andere opstelling. In een lage kruipruimte zetten we liever een adsorptiedroger bij het luik, die de lucht eronder droogt. Staat er water op de bodem, dan moet dat eerst weg en moet de oorzaak gevonden worden.",
      },
      {
        q: "Hoe lang huur ik een droger na een nieuwe dekvloer in Reuver?",
        a: "Reken voor een cementdekvloer op enkele weken, afhankelijk van de dikte en het seizoen. Wie de droger meteen na het leggen plaatst en de ramen dicht houdt, wint daar veel tijd mee. Een meting vertelt wanneer de vloer klaar is.",
      },
      {
        q: "Rijden jullie helemaal vanuit Antwerpen naar Beesel?",
        a: "Ja. Ons magazijn staat in Aartselaar en Beesel is een lange rit. Daarom leveren we op een afgesproken dag en combineren we die rit met andere adressen in Midden- en Noord-Limburg. De offerte toont vooraf wat de levering kost.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bergen-limburg",
    title: "Bouwdroger huren Bergen (L.), 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bergen (L.)? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bergen (L.)",
    kicker: "Nederlands Limburg · tussen Maas en Maasduinen",
    rit: { afstand: "circa 180 km", tijd: "bijna twee uur" },
    intro: [
      "Bergen ligt in Noord-Limburg **op de oostoever van de Maas**, tussen Venlo en Gennep. Bij de gemeente horen **Nieuw-Bergen, Bergen, Afferden, Aijen, Siebengewald, Well en Wellerlooi**. Vanuit Aartselaar rijden we er bijna twee uur over.",
      "Tussen de Maas en de Duitse grens liggen de **Maasduinen**, een nationaal park met **landduinen, heide en vennen**. Bij Well ligt het **Leukermeer**, een recreatieplas, en het dorp heeft een kasteel aan de rivier.",
    ],
    bouw: {
      kop: "Huizen op duinzand en woningen aan de Maas",
      alineas: [
        "Een groot deel van de gemeente ligt **op zandgrond**. Huizen daar hebben weinig last van grondvocht, dus bij een verbouwing gaat het vooral om **bouwvocht**: een nieuwe dekvloer, stucwerk of een aanbouw. Een condensdroger met gesloten ramen haalt dat er het snelst uit.",
        "Dichter bij de rivier, in **Well en Aijen**, ligt de grond lager. Wie daar een **vakantiewoning of oudere woning** opknapt, krijgt vaker te maken met koude muren en een vochtige benedenverdieping. Een huis dat een tijd leeg stond, moet eerst **opwarmen** voordat een droger zijn werk kan doen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning op het zand** in Bergen of Siebengewald: 70 liter per dag voor dekvloer en stucwerk." },
      { key: "teddh20", waarom: "Voor **een vakantiewoning of huis dat lang leeg stond**: de kachel van 20 kW brengt de ruimte boven 15 °C. Hij vraagt krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor **een kleine woning of één verbouwde kamer** bij de recreatieplas, waar een grote droger te veel is." },
      { key: "ttv4500", waarom: "Langs **een koude muur in een huis bij de Maas** haalt hij de natte luchtlaag weg, zodat de droger beter werkt." },
    ],
    levering: {
      kop: "Leveren in Bergen (L.): voorbij Venlo, over de Maas",
      alinea:
        "We rijden **over de E34 en de A67** naar Venlo en dan noordwaarts naar de oostoever van de Maas, samen bijna twee uur. U kiest een leverdatum bij de boeking, en **we stemmen de leverdag met u af** zodat we de rit kunnen combineren met adressen in Venlo, Venray of Gennep. Vul **de plaatsnaam en postcode** volledig in, dan komt er geen verwarring met een ander Bergen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Bergen (L.): bijna vier uur rijden",
      alinea:
        "Naar Aartselaar en terug bent u **bijna vier uur** onderweg. Voor een bouwdroger is dat zelden de moeite. Laat ons leveren en ophalen, dan **plaatst de technicus** de toestellen meteen op de juiste plek.",
    },
    buren: ["gennep", "venlo", "venray", "horst-aan-de-maas"],
    faq: [
      {
        q: "Gaat deze pagina over Bergen in Limburg of over Bergen bij Mons?",
        a: "Over Bergen in Nederlands Limburg, met onder meer Nieuw-Bergen, Well, Afferden, Aijen en Siebengewald. Bergen in Henegouwen (Mons) en Bergen op Zoom zijn andere gemeenten. Controleer bij de boeking de postcode, dan komt de droger op het juiste adres.",
      },
      {
        q: "Kan ik een droger huren voor een vakantiewoning bij het Leukermeer?",
        a: "Ja. Na een renovatie of een lekkage in een vakantiewoning plaatsen we een droger, eventueel met een kachel als het huis onverwarmd is. Spreek vooraf af hoe de technicus binnen kan als u er op de leverdag zelf niet bent.",
      },
      {
        q: "Is een woning op zandgrond sneller droog dan een op klei?",
        a: "Het bouwvocht in een dekvloer of pleisterlaag droogt even snel, want dat hangt af van de lucht in de ruimte. Het verschil zit in wat er van buiten bijkomt: op zand trekt er minder grondvocht naar binnen, dus blijft een droge vloer ook droog.",
      },
      {
        q: "Waarom plannen jullie een vaste leverdag in plaats van een termijn?",
        a: "Bergen ligt ver van ons magazijn, dus combineren we de rit met andere adressen in Noord-Limburg. Met een afgesproken dag weet u waar u aan toe bent, en heeft de technicus de tijd om alles rustig op te stellen en te meten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gennep",
    title: "Bouwdroger huren Gennep, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gennep? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gennep",
    kicker: "Nederlands Limburg · waar de Niers de Maas bereikt",
    rit: { afstand: "circa 195 km", tijd: "ongeveer twee uur" },
    intro: [
      "Gennep is een oud stadje in het noorden van Limburg, op de plek waar **de Niers uitmondt in de Maas**. Bij de monding liggen de resten van **het Genneperhuis**, een vesting die de rivieren bewaakte. Het **oude raadhuis** op de markt is het bekendste gebouw van de kern.",
      "Bij de gemeente horen ook **Ottersum, Milsbeek, Ven-Zelderheide en Heijen**. Ten oosten ligt de **Duitse grens**, ten zuiden beginnen de bossen en duinen van de Maasduinen. Vanuit Aartselaar is Gennep ongeveer twee uur rijden.",
    ],
    bouw: {
      kop: "Tussen twee rivieren: lage grond en oude kernen",
      alineas: [
        "Waar twee rivieren samenkomen, ligt de grond **laag en vaak kleiig**. Oudere woningen in de kern van Gennep en in Heijen hebben daardoor vaker een **vochtige kelder of kruipruimte**. Bij een renovatie meten we hier eerst of het vocht uit de constructie komt of van onderen.",
        "In **Ottersum en Milsbeek** krijgen veel woningen **nieuwe isolatie, een nieuwe keuken of badkamer**. Dat levert bouwvocht op dat goed weg te drogen is. Houd de woning tijdens het drogen dicht en lucht niet tegelijk.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning in Ottersum of Milsbeek** die gerenoveerd wordt: 70 liter per dag, voor een verdieping of een open benedenruimte." },
      { key: "revolution", waarom: "**Voor de kelder van een ouder huis in de kern**, laag bij de rivieren, waar de lucht koud en vochtig blijft." },
      { key: "ttk650", waarom: "Voor **een grote verbouwing of een woonboerderij** in het buitengebied: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Voor **een natte vloer na een lekkage**: hij blaast gericht over het natte deel en versnelt de verdamping." },
    ],
    levering: {
      kop: "Leveren in Gennep: de lange rit naar het noorden van Limburg",
      alinea:
        "Gennep ligt **ongeveer twee uur** van Aartselaar, via de E34, de A67 en de A73. U kiest een leverdatum bij de boeking en **we plannen de leverdag samen**, zodat we de rit kunnen combineren met andere adressen in de regio. De technicus plaatst de toestellen, legt de afvoerslang en **meet de beginwaarde**, zodat u de voortgang kunt volgen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Gennep: vier uur heen en terug",
      alinea:
        "Heen en terug naar Aartselaar rijdt u **ongeveer vier uur**. Voor een bouwdroger staat dat niet in verhouding. Laat ons leveren en ophalen, ook als u de toestellen maar een paar weken nodig hebt.",
    },
    buren: ["mook-en-middelaar", "bergen-limburg", "land-van-cuijk"],
    faq: [
      {
        q: "Mijn kelder in Gennep is vochtig. Kan een bouwdroger dat oplossen?",
        a: "Als het om achtergebleven vocht na een renovatie of een lekkage gaat, wel. Komt er telkens water door de muur of de vloer, bijvoorbeeld bij een hoge waterstand, dan moet eerst de oorzaak aangepakt worden. Een vochtmeting bij de plaatsing laat zien wat het is.",
      },
      {
        q: "Hoe ver rijden jullie voor een levering in Gennep?",
        a: "Vanaf ons magazijn in Aartselaar is het ongeveer twee uur rijden. Daarom spreken we samen een leverdag af in plaats van een termijn, en combineren we uw adres met andere leveringen in Noord-Limburg en het Land van Cuijk.",
      },
      {
        q: "Mag ik tijdens het drogen gewoon blijven luchten?",
        a: "Beter niet. Open ramen laten vochtige buitenlucht binnen, en dan werkt de droger daartegen in. Houd ramen en buitendeuren dicht en laat de binnendeuren open, zodat de droger het hele huis kan bereiken. Lucht hooguit kort.",
      },
      {
        q: "Kunnen jullie ook een woonboerderij in Ven-Zelderheide drogen?",
        a: "Ja. Bij een woonboerderij kijken we eerst naar het volume en de manier waarop de ruimtes in elkaar overlopen. Vaak is een grote droger met een ventilator genoeg; bij een open deel onder het dak zetten we er een tweede toestel bij.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "mook-en-middelaar",
    title: "Bouwdroger huren Mook en Middelaar, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Mook en Middelaar? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Mook en Middelaar",
    kicker: "Nederlands Limburg · de noordelijkste gemeente aan de Maas",
    rit: { afstand: "circa 205 km", tijd: "ruim twee uur" },
    intro: [
      "Mook en Middelaar is de **noordelijkste gemeente van Limburg**, vlak onder Nijmegen. Bij de gemeente horen **Mook, Middelaar, Molenhoek en Plasmolen**. Molenhoek sluit bijna aan op de Nijmeegse wijken, Middelaar en Plasmolen zijn landelijk gebleven. Vanuit Aartselaar rijden we er ruim twee uur over.",
      "De **Mookerheide en de Sint-Jansberg** vormen een **stuwwal** met bos en heide, vlak naast het rivierdal van de Maas. Op de heide werd in de zestiende eeuw de **Slag op de Mookerheide** uitgevochten. Langs de Maas ligt de **Mookerplas**, een zandwinplas.",
    ],
    bouw: {
      kop: "Villa's tegen de heuvel, dorpswoningen in het rivierdal",
      alineas: [
        "Aan de rand van de bossen staan **vrijstaande villa's en landhuizen**, vaak met een kelder en een grote woonruimte. Wie zo'n huis verbouwt, brengt veel water in **een groot volume**. Om binnen de planning van de aannemer te blijven, is daar een zware droger nodig, soms twee.",
        "In **Molenhoek en Mook** gaat het vaker om rijwoningen en twee-onder-een-kapwoningen met een **nieuwe dekvloer, badkamer of keuken**. Lager in het rivierdal, dicht bij de Maas, is een kruipruimte vaak vochtiger. De technicus meet bij de start, zodat u weet wat bouwvocht is en wat niet.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een villa of landhuis aan de bosrand**: 110 liter per dag, voor een grote woonruimte tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "**Voor een woning in Molenhoek of Mook** met een nieuwe dekvloer: 70 liter per dag, aan te sluiten op een standaard stopcontact." },
      { key: "revolution", waarom: "Voor **de kelder van een villa tegen de heuvel**, die koel blijft. Deze adsorptiedroger werkt daar beter dan een condensdroger." },
      { key: "ttv4500", waarom: "In **een hoge woonkamer of vide** brengt hij de lucht in beweging, zodat ook het stucwerk bovenaan even snel droogt." },
    ],
    levering: {
      kop: "Leveren in Mook en Middelaar: de verste rit in Limburg",
      alinea:
        "Vanuit Aartselaar rijden we **via de E34, de A67 en de A73** ruim twee uur naar het noorden, tot bijna in Nijmegen. Het is **een van onze langste ritten**. U kiest een leverdatum bij de boeking, we stemmen de **leverdag met u af** en combineren hem met adressen in de omgeving. Laat bij een villa aan een bosweg vooraf weten of de oprit geschikt is voor een bestelwagen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Mook: ruim vier uur rijden",
      alinea:
        "Heen en terug naar Aartselaar is **ruim vier uur** rijden. Voor een droger is dat geen redelijke optie. Laat ons leveren, dan **plaatst de technicus de toestellen** en halen we ze later weer op.",
    },
    buren: ["gennep", "land-van-cuijk"],
    faq: [
      {
        q: "Leveren jullie ook in Molenhoek, zo dicht bij Nijmegen?",
        a: "Ja, Molenhoek hoort bij de gemeente Mook en Middelaar en ligt in ons leveringsgebied. Voor een adres in Nijmegen zelf of elders in Gelderland bekijken we of de rit in de planning past. Vragen? Mail of bel ons gerust.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een grote villa?",
        a: "Dat hangt af van het volume en van hoe open het huis is. Een villa met een vide en een open keuken behandelen we als één groot volume. Vaak zetten we een zware droger beneden en een tweede op de verdieping, en rekenen we ter plaatse na.",
      },
      {
        q: "Kan de bestelwagen tot aan een huis aan de bosrand komen?",
        a: "Meestal wel, maar onverharde of smalle bospaden zijn niet altijd geschikt. Meld bij de boeking hoe de toegang is. Dan neemt de technicus een steekwagen mee en weet hij vooraf waar hij veilig kan stoppen om uit te laden.",
      },
      {
        q: "Wat kost een levering in Mook en Middelaar, zo ver van Antwerpen?",
        a: "Dat ziet u in de offerte, nog voor u bevestigt. Daarin staan de huur, de levering en de ophaling apart vermeld. We combineren de rit met andere adressen in de streek, zodat u niet alleen voor de hele afstand opdraait.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "echt-susteren",
    title: "Bouwdroger huren Echt-Susteren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Echt-Susteren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Echt-Susteren",
    kicker: "Nederlands Limburg · de smalste strook van Nederland",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Bij Susteren is Nederland **op zijn smalst**: tussen de Maas en de Duitse grens ligt hier maar een paar kilometer. In die strook liggen Echt, Susteren, Pey, Roosteren, Dieteren en Nieuwstadt, met de A2, het spoor en het Julianakanaal vlak naast elkaar.",
      "Aan de westkant liggen de dorpen langs de Maas, aan de oostkant Koningsbosch en Maria-Hoop tegen de Duitse grens. Vanuit ons magazijn in Aartselaar is het **ongeveer anderhalf uur rijden**. Wij leveren de toestellen, plaatsen ze en halen ze weer op.",
    ],
    bouw: {
      kop: "Dorpen bij de Maas en nieuwbouw tegen de grens",
      alineas: [
        "**In Roosteren en de andere dorpen bij de Maas** kan hoogwater een kelder of benedenverdieping onder water zetten. Pomp eerst het water weg en haal natte vloerbedekking en isolatie eruit. Pas daarna heeft drogen zin, met een droger van voldoende capaciteit en een ventilator die over de vloer blaast.",
        "In de kernen Echt en Susteren gaat het vaker om renovatie: **een oud dorpshuis met dikke bakstenen muren** dat een nieuwe dekvloer of nieuw pleisterwerk krijgt. Dikke muren geven hun vocht langzaam af. Laat het restvocht meten voordat de vloerlegger of de schilder begint.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een benedenverdieping na hoogwater**: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor een dorpswoning in Echt of Susteren met een **nieuwe dekvloer**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "**Blaast laag over de vloer** waar water heeft gestaan, zodat ook de hoeken van een kelder meedrogen. Spatwaterdicht volgens IP55." },
      { key: "ttk170", waarom: "Voor nieuwbouw in Koningsbosch of Maria-Hoop, kamer per kamer: **compact, 0,75 kW** en aan te sluiten op een standaard stopcontact." },
    ],
    levering: {
      kop: "Levering in Echt-Susteren: op afspraak",
      alinea:
        "Echt-Susteren ligt aan de A2, op ongeveer anderhalf uur rijden van Aartselaar. **U kiest bij de boeking een leverdatum**, en de levering zelf spreken we met u af. Waar het kan, combineren we de rit met andere adressen in Midden-Limburg. De technicus plaatst de toestellen en legt uit hoe u de condensafvoer controleert.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Afhalen kan op afspraak in ons magazijn, **ongeveer anderhalf uur rijden** van Echt. Ophalen en terugbrengen kosten u samen twee halve dagen, en een droger moet rechtop in de auto staan. Voor de meeste adressen in Echt-Susteren is laten leveren daarom de eenvoudigste keuze.",
    },
    buren: ["maasgouw", "roerdalen", "sittard-geleen", "maaseik"],
    faq: [
      {
        q: "Mijn huis in Roosteren stond in het water. Hoe pakken jullie dat aan?",
        a: "Eerst moet het staande water weg en moeten natte vloerbedekking en isolatie eruit. Daarna plaatsen we een droger en een ventilator die over de vloer blaast. Laat muren en vloer meten voordat u afwerkt, zodat u weet dat het vocht eruit is.",
      },
      {
        q: "Leveren jullie ook in Koningsbosch en Maria-Hoop?",
        a: "Ja, Koningsbosch en Maria-Hoop horen bij Echt-Susteren en vallen binnen ons leveringsgebied. Daar gaat het meestal om nieuwbouw of een verbouwing, waarbij het vocht uit de dekvloer en het pleisterwerk moet.",
      },
      {
        q: "Waarom duurt drogen na hoogwater langer dan in nieuwbouw?",
        a: "In nieuwbouw droogt u het water uit de dekvloer en het pleisterwerk, en die hoeveelheid is beperkt. Na hoogwater zit het water ook in het metselwerk en soms onder de vloer. Zolang de rivier en het grondwater hoog staan, kan er bovendien vocht bijkomen.",
      },
      {
        q: "Kan ik in Nederland een bouwdroger huren bij een Belgisch bedrijf?",
        a: "Ja. We leveren vanuit Aartselaar bij Antwerpen, ook in het zuiden van Nederland. De offerte vooraf maakt duidelijk wat huur, levering en ophaling kosten. Vragen? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "leudal",
    title: "Bouwdroger huren Leudal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Leudal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Leudal",
    kicker: "Nederlands Limburg · dorpen tussen de Peel en de Maas",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Leudal is **een gemeente van dorpen**: Heythuysen, Haelen, Roggel, Neer, Horn, Hunsel, Baexem, Grathem en een reeks kleinere kernen. De naam komt van het Leudal, het bosrijke dal van de Leubeek midden in de gemeente.",
      "Aan de westkant loopt het land op naar de Peel, aan de oostkant liggen Neer, Buggenum en Horn dicht bij de Maas. Vanuit ons magazijn in Aartselaar rijden we er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Boerderijen, dorpshuizen en woningen bij de beken",
      alineas: [
        "In het buitengebied van Leudal worden veel **oude boerderijen en schuren** tot woning verbouwd. Zo'n verbouwing brengt in één keer veel water binnen: een nieuwe dekvloer over een grote oppervlakte en nieuw pleisterwerk tegen oude muren. Een hoge schuur heeft bovendien veel volume, en dat vraagt meer droogcapaciteit dan een woonkamer.",
        "In de dorpen langs de Maas en de beken kan een kelder of een laag gelegen benedenverdieping nat worden bij hoog water. **Pomp na wateroverlast eerst leeg** en haal natte materialen weg. Daarna plaatsen we een droger en zo nodig een ventilator.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur met veel volume**: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttv4500", waarom: "In een hoge, open ruimte blijft vochtige lucht boven de vloer hangen. **4 500 m³ per uur** zet die lucht in beweging, zodat de dekvloer gelijkmatig droogt." },
      { key: "teddh30", waarom: "**Voor een onverwarmde boerderij in de winter.** Onder 15 °C werkt een condensdroger traag. Deze kachel van 30 kW vraagt een 400 V-aansluiting (krachtstroom)." },
      { key: "ttk350", waarom: "Voor een dorpswoning in Heythuysen of Haelen: 70 liter per dag, voor een benedenverdieping met nieuw pleisterwerk of een nieuwe dekvloer." },
    ],
    levering: {
      kop: "Levering in Leudal: u kiest een leverdatum",
      alinea:
        "De kernen van Leudal liggen ver uit elkaar en op ruim een uur van ons magazijn. Daarom leveren we hier **op afspraak**: u kiest een leverdatum bij de boeking en wij bevestigen de levering. Vermeld of het om een schuur, een kelder of een woning gaat, dan brengt de technicus de juiste toestellen mee.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is ver",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ruim een uur rijden** van Leudal. Voor een verbouwing met meerdere toestellen past dat zelden in één auto. Laten leveren bespaart u twee keer een rit heen en terug.",
    },
    buren: ["roermond", "maasgouw", "nederweert", "weert", "peel-en-maas"],
    faq: [
      {
        q: "Hoe droog ik een verbouwde boerderij met een hoge deel?",
        a: "Met meer capaciteit dan in een woning, en met luchtbeweging. In een hoge ruimte stijgt warme, vochtige lucht op en blijft koudere lucht boven de vloer hangen. Een ventilator mengt die lucht en een grote droger haalt het vocht eruit. Sluit de ruimte zo goed mogelijk af, anders droogt u de buitenlucht.",
      },
      {
        q: "Bedienen jullie alle kernen van Leudal?",
        a: "Ja, van Heibloem en Roggel aan de kant van de Peel tot Neer, Buggenum en Horn bij de Maas, en ook Hunsel, Ittervoort en Neeritter. Omdat de kernen ver uit elkaar liggen, stemmen we de leverdatum met u af.",
      },
      {
        q: "Moet er in de winter een kachel bij in een onverwarmde schuur?",
        a: "Meestal wel. Een condensdroger haalt onder ongeveer 15 °C veel minder water uit de lucht, en een onverwarmde schuur wordt in de winter kouder dan dat. Een elektrische bouwkachel brengt de ruimte op temperatuur. De kachels van 20 en 30 kW vragen wel een 400 V-aansluiting.",
      },
      {
        q: "Wat als de dekvloer op de geplande einddatum nog niet droog is?",
        a: "Laat het restvocht meten met een methode die bij de dekvloer past. Zit het nog boven de waarde die uw vloerlegger vraagt, neem dan contact met ons op. Dan bekijken we samen een verlenging van de huur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "maasgouw",
    title: "Bouwdroger huren Maasgouw, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Maasgouw? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Maasgouw",
    kicker: "Nederlands Limburg · Thorn en de Maasplassen",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Maasgouw bestaat uit Thorn, Maasbracht, Heel, Wessem, Beegden, Linne, Stevensweert en Ohé en Laak. Het bekendst is **Thorn, het witte stadje**, met witgekalkte huizen rond de abdijkerk. Maasbracht is een binnenvaartdorp met een grote haven en een sluis in het Julianakanaal.",
      "Tussen de dorpen liggen de **Maasplassen**, meren die zijn ontstaan door grindwinning. Het grondwater hangt hier nauw samen met de stand van de Maas. Ons magazijn in Aartselaar ligt op bijna anderhalf uur rijden.",
    ],
    bouw: {
      kop: "Witte gevels, oude muren en het peil van de Maas",
      alineas: [
        "**In Thorn en Stevensweert** staan oude huizen met dikke bakstenen muren, vaak gekalkt of geschilderd. Zulke muren moeten rustig drogen: wie te snel droogt, riskeert scheuren in het pleisterwerk of zouten die naar de oppervlakte komen. Kies daarom een droger op maat van de ruimte, niet de grootste.",
        "In de dorpen dicht bij de Maas en de plassen komt het vocht vaker van onderen. Bij hoog water stijgt het grondwater mee en kan een kelder vocht trekken. In de nieuwere wijken van Maasbracht en Heel gaat het eerder om **een nieuwbouwwoning met een verse dekvloer** die droog moet zijn voordat de vloer erop komt.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een oud huis in Thorn, kamer per kamer**: 50 liter per dag, voor ruimtes tot ongeveer 250 m³, zodat oude muren niet te hard drogen." },
      { key: "ttk650", waarom: "Voor een kelder of benedenverdieping die bij hoog water vocht trok: **110 liter per dag**, voor ruimtes tot ongeveer 600 m³." },
      { key: "revolution", waarom: "**Voor een zwevende vloer of een voorzetwand.** Deze adsorptiedroger blaast droge lucht via slangen in de constructie en werkt ook in een koude ruimte." },
      { key: "ttk350", waarom: "Voor nieuwbouw in Maasbracht of Heel: 70 liter per dag, voor een woning met een verse dekvloer tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Levering in Maasgouw: op een datum die u kiest",
      alinea:
        "We rijden naar Maasgouw via de E313 en Belgisch Limburg, en steken de Maas over bij Kinrooi of Maaseik. Bij de boeking kiest u een leverdatum; het precieze moment van de levering spreken we met u af. In de smalle straten van Thorn helpt het als u vooraf meldt **waar de bestelwagen kan stoppen**.",
    },
    afhalen: {
      kop: "Zelf afhalen: een rit via Belgisch Limburg",
      alinea:
        "Aartselaar ligt **bijna anderhalf uur** rijden van Thorn. Neem een auto waarin een droger rechtop kan staan, want liggend vervoeren kan het toestel beschadigen. Voor een kelder na hoog water is laten leveren de eenvoudigere weg.",
    },
    buren: ["roermond", "echt-susteren", "leudal", "kinrooi", "maaseik"],
    faq: [
      {
        q: "Kan een bouwdroger kwaad in een historisch huis in Thorn?",
        a: "Niet als het toestel bij de ruimte past. Oude kalkmuren hebben tijd nodig: te snel en te hard drogen kan scheurtjes geven of zouten naar buiten trekken. Daarom kiezen we in zo'n huis vaak een kleiner toestel per kamer, zodat de droging rustig verloopt.",
      },
      {
        q: "Wat is een adsorptiedroger en wanneer heb ik die nodig?",
        a: "Een adsorptiedroger blaast droge lucht via slangen in een constructie, bijvoorbeeld onder een zwevende vloer of achter een voorzetwand. Dat helpt als er water onder de vloer is gelopen. Hij werkt ook in koude ruimtes. Bel ons eerst, dan bekijken we samen of uw vloer zich ervoor leent.",
      },
      {
        q: "Speelt het peil van de Maasplassen mee bij een natte kelder?",
        a: "Vaak wel. De plassen en de Maas staan in verbinding met het grondwater in de grind- en zandlagen eronder. Staat de rivier hoog, dan stijgt het grondwater mee en kan een kelder vocht trekken. Een droger helpt na afloop; tijdens hoog water zelf heeft drogen weinig zin.",
      },
      {
        q: "Leveren jullie ook op het eiland van Stevensweert en in Ohé en Laak?",
        a: "Ja, Stevensweert en Ohé en Laak horen bij Maasgouw en vallen binnen ons leveringsgebied. Geef bij de boeking het volledige adres en eventuele bijzonderheden over de toegang door, dan plannen we de rit daarop.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nederweert",
    title: "Bouwdroger huren Nederweert, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Nederweert? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Nederweert",
    kicker: "Nederlands Limburg · aan de rand van de Peel",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Nederweert ligt **op de overgang van de Kempen naar de Peel**. Bij het dorp komen drie kanalen samen: de Zuid-Willemsvaart, de Noordervaart en het kanaal Wessem-Nederweert. Bij de gemeente horen ook Budschop, Ospel, Leveroy en Nederweert-Eind.",
      "Aan de noordkant ligt **Nationaal Park De Groote Peel**. Een groot deel van het buitengebied is landbouwgrond, met veel boerenbedrijven. Vanuit ons magazijn in Aartselaar is het ruim een uur rijden, via Lommel en Weert.",
    ],
    bouw: {
      kop: "Vochtige kruipruimtes en verbouwde bedrijfsgebouwen",
      alineas: [
        "Op de lage Peelgrond staat het grondwater vaak dicht onder het maaiveld. Een kruipruimte kan daar vochtig blijven, en in een natte winter merkt u dat aan **een muffe geur** of condens tegen koude muren. Een bouwdroger lost dat alleen op als het vocht van een lekkage of een verbouwing komt.",
        "In het buitengebied worden boerderijen en bedrijfsgebouwen tot woning verbouwd. Dat betekent grote oppervlakken nieuwe dekvloer en vaak **een ruimte zonder verwarming**. In de dorpskernen gaat het eerder om een rijtjeshuis of een twee-onder-een-kap met een nieuwe badkamer of een vernieuwde benedenverdieping.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning met een nieuwe dekvloer**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "Voor een verbouwd bedrijfsgebouw of een garage zonder verwarming: **20 kW op 400 V** brengt de ruimte op een temperatuur waarbij de droger goed werkt." },
      { key: "ttv4500", waarom: "**Voor een grote, vlakke dekvloer** in een verbouwde stal of schuur: 4 500 m³ per uur breekt de vochtige luchtlaag boven de vloer." },
      { key: "ttk170", waarom: "Voor een badkamer of een kamer in een woning in Ospel of Budschop: compact, 0,75 kW en op een standaard stopcontact." },
    ],
    levering: {
      kop: "Levering in Nederweert: op afspraak",
      alinea:
        "Bij de boeking kiest u de gewenste leverdatum; het precieze moment stemmen we daarna met u af. Waar het kan, combineren we de rit met andere adressen in de regio. Ligt uw adres in het buitengebied aan een smalle weg of op een erf, meld dan **waar de bestelwagen kan keren**. De technicus plaatst de toestellen en stelt ze in.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur rijden",
      alinea:
        "Wie zelf rijdt, is **ruim een uur** onderweg naar ons magazijn. Voor één compact toestel kan dat, als het rechtop in de auto past. Voor een verbouwing met meerdere toestellen en een kachel is laten leveren praktischer.",
    },
    buren: ["weert", "leudal", "peel-en-maas", "asten", "someren"],
    faq: [
      {
        q: "Waarom blijft mijn kruipruimte in Nederweert vochtig?",
        a: "Op lage Peelgrond staat het grondwater vaak hoog, en een kruipruimte ligt daar dicht boven. Een bouwdroger haalt vocht uit de lucht, maar als het grondwater blijft aanvoeren, is dat dweilen met de kraan open. Na een lekkage of een verbouwing helpt drogen wel; bij blijvend vocht moet ook de oorzaak bekeken worden.",
      },
      {
        q: "Droogt een dekvloer in een verbouwde stal net zo snel als in een woning?",
        a: "Meestal trager. Een stal of schuur is groter, hoger en vaak nog onverwarmd. Dan heeft u meer droogcapaciteit nodig, een ventilator die de lucht boven de vloer in beweging houdt en in de koude maanden een bouwkachel. Geef ons de afmetingen door, dan stellen we de opstelling samen.",
      },
      {
        q: "Komen jullie ook in Ospel, Leveroy en Nederweert-Eind?",
        a: "Ja, die kernen horen bij de gemeente en vallen binnen ons leveringsgebied. Omdat het buitengebied uitgestrekt is, vragen we bij de boeking het volledige adres en eventuele bijzonderheden over de toegang.",
      },
      {
        q: "Hoe weet ik dat de dekvloer klaar is voor de vloerlegger?",
        a: "Door te meten. Welke vochtwaarde de vloerlegger accepteert, hangt af van het soort dekvloer en de vloer die erop komt. Laat het restvocht meten met een methode die bij de dekvloer past, zodat u een concreet getal kunt doorgeven in plaats van een schatting.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "roerdalen",
    title: "Bouwdroger huren Roerdalen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Roerdalen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Roerdalen",
    kicker: "Nederlands Limburg · het dal van de Roer",
    rit: { afstand: "circa 140 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Roerdalen ligt **in het dal van de Roer**, de rivier die uit Duitsland komt en bij Roermond in de Maas uitmondt. De gemeente telt onder meer Sint Odiliënberg met zijn basiliek, Herkenbosch, Melick, Vlodrop, Montfort en Posterholt, en grenst in het oosten aan Duitsland.",
      "Aan die oostkant ligt **Nationaal Park De Meinweg**, met heide en bos op hoger gelegen grond. Langs de Roer ligt het land lager. Vanuit Aartselaar is het ruim anderhalf uur rijden, en daarom plannen we elke levering hier vooraf.",
    ],
    bouw: {
      kop: "Wonen langs de Roer en aan de rand van de Meinweg",
      alineas: [
        "**De dorpen langs de Roer** liggen in een dal waar het water na langdurige regen snel kan stijgen. Een woning dicht bij de rivier kan dan water in de kelder of op de benedenverdieping krijgen. Daarna moeten niet alleen de lucht, maar ook de vloer en het onderste deel van de muren drogen. Dat gaat beter met een droger én een ventilator.",
        "Op de hogere grond richting de Meinweg gaat het vaker om nieuwbouw en verbouwing: **een uitbouw of een nieuwe dekvloer** die droog moet zijn voor de afwerking. In Montfort en de oude kernen worden daarnaast oudere dorpswoningen en boerderijen gerenoveerd.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na water uit de Roer op een benedenverdieping**: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Voor een natte vloer bij de rivier: **de luchtstroom gaat laag over de vloer** en in de hoeken, waar het water het langst blijft. Spatwaterdicht (IP55)." },
      { key: "ttk350", waarom: "Voor een uitbouw of nieuwbouw bij de Meinweg: **70 liter per dag**, genoeg voor een benedenverdieping tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "Voor een kelder of een koude, lege woning in de winter: onder 15 °C droogt een condensdroger traag. **Deze kachel van 30 kW** vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Levering in Roerdalen: een lange rit, goed gepland",
      alinea:
        "Roerdalen ligt voor ons aan de andere kant van Roermond, op ruim anderhalf uur rijden. U kiest een leverdatum wanneer u boekt, en de levering zelf gebeurt op afspraak. Gaat het om waterschade, **vertel dan hoe hoog het water stond** en welke ruimtes nat zijn. Dan neemt de technicus meteen de juiste toestellen mee.",
    },
    afhalen: {
      kop: "Afhalen: ruim anderhalf uur enkele reis",
      alinea:
        "Ons magazijn ligt **ruim anderhalf uur rijden** van Sint Odiliënberg. Een toestel afhalen kost u dus al snel een halve dag, en terugbrengen nog eens. Bij waterschade wilt u bovendien bij het huis blijven. Laten leveren is hier bijna altijd de betere keuze.",
    },
    buren: ["roermond", "echt-susteren"],
    faq: [
      {
        q: "De Roer stond hoog en mijn kelder is nat. Wanneer kan ik beginnen met drogen?",
        a: "Zodra het water weg is en niet meer terugkomt. Drogen terwijl de rivier nog hoog staat heeft weinig zin, want het grondwater blijft dan aanvoeren. Pomp eerst leeg, verwijder natte materialen en laat ons daarna een droger en een ventilator plaatsen.",
      },
      {
        q: "Heb ik bij de Meinweg minder last van vocht?",
        a: "Van grondwater meestal wel, want die grond ligt hoger dan het rivierdal. Maar bouwvocht blijft: een nieuwe dekvloer of vers pleisterwerk brengt veel water in huis, wat de ondergrond ook is. Daarvoor is een bouwdroger evengoed nodig.",
      },
      {
        q: "Rijden jullie helemaal tot Vlodrop aan de Duitse grens?",
        a: "Ja. Vlodrop hoort bij Roerdalen en valt binnen ons leveringsgebied, net als Herkenbosch, Melick, Montfort en Posterholt. Omdat het een lange rit is, stemmen we de leverdatum vooraf met u af.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een natte benedenverdieping?",
        a: "Dat hangt af van het volume en van hoe nat vloer en muren zijn. Na wateroverlast is een grote droger met een of twee ventilatoren een gebruikelijke opstelling voor een benedenverdieping. De calculator geeft een eerste inschatting; bel ons als uw situatie afwijkt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "roermond",
    title: "Bouwdroger huren Roermond, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Roermond? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Roermond",
    kicker: "Nederlands Limburg · waar de Roer in de Maas stroomt",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Roermond ligt **op de plek waar de Roer in de Maas uitmondt**. In de oude binnenstad staan de Munsterkerk en de Sint-Christoffelkathedraal, en architect Pierre Cuypers woonde en werkte er. Veel bezoekers kennen de stad van het outletcentrum aan de rand van het centrum.",
      "Ten westen en zuiden van de stad liggen de **Maasplassen**, ontstaan door grindwinning. Tot de gemeente horen ook Swalmen, Herten, Maasniel en Asenray. Vanuit Aartselaar is het ongeveer anderhalf uur rijden.",
    ],
    bouw: {
      kop: "Binnenstadspanden en woningen bij het water",
      alineas: [
        "**In de binnenstad** staan oude panden met kelders, vaak met een winkel beneden en woonruimte erboven. Bij een verbouwing komt veel vocht vrij uit nieuw pleisterwerk en een nieuwe dekvloer, op plekken waar de lucht weinig circuleert. Een kelder onder een oud stadspand droogt zelden vanzelf goed.",
        "In Herten, Swalmen en andere delen dicht bij de Maas en de Roer kan hoog water het grondwater laten stijgen of een kelder laten vollopen. In de **naoorlogse wijken en de nieuwbouw** gaat het om bouwdroging: een nieuwe woning of uitbouw die op tijd droog moet zijn voor de afwerking.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een bovenwoning of appartement in de binnenstad**: compact genoeg voor een smalle trap, met een verbruik van 0,75 kW." },
      { key: "ttk350", waarom: "Voor een verbouwd stadspand of een nieuwbouwwoning: **70 liter per dag**, voor een hele verdieping tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor een volgelopen kelder in Herten of Swalmen: **110 liter per dag**, de grootste van onze drie condensdrogers." },
      { key: "ttv4500", waarom: "**Voor een kelder waar de lucht stilstaat**: 4 500 m³ per uur houdt de lucht in beweging, zodat ook de muren in de hoeken drogen." },
    ],
    levering: {
      kop: "Levering in Roermond en de kerkdorpen",
      alinea:
        "Roermond ligt aan de A73, vlak bij de A2. Bij de boeking kiest u een leverdatum, waarna we de levering met u afspreken en waar mogelijk combineren met andere ritten in Midden-Limburg. In de binnenstad gelden **beperkingen voor laden en lossen**; meld vooraf waar de bestelwagen kan staan.",
    },
    afhalen: {
      kop: "Zelf afhalen: ongeveer anderhalf uur rijden",
      alinea:
        "Aartselaar ligt **ongeveer anderhalf uur** van Roermond. Voor één klein toestel kan afhalen een optie zijn als u toch die kant op rijdt; vervoer het rechtop. Voor een kelder of een hele woning is laten leveren eenvoudiger.",
    },
    buren: ["roerdalen", "leudal", "maasgouw", "beesel"],
    faq: [
      {
        q: "Kan een bouwdroger in een oud winkelpand met bovenwoning?",
        a: "Ja. In een oud pand met een winkel beneden en woonruimte erboven plaatsen we vaak een toestel per verdieping, zodat elke laag gelijk opdroogt. De Boost is compact genoeg voor een smalle trap. Blijft de winkel open, dan zoeken we samen een plek waar het toestel niet in de weg staat.",
      },
      {
        q: "Mijn kelder in Herten liep vol bij hoog water. Wat nu?",
        a: "Wacht tot het water gezakt is en niet meer terugkomt. Pomp leeg en haal natte spullen en materialen weg. Daarna plaatsen we een grote droger met een ventilator. Laat voor de afwerking het restvocht in muren en vloer meten.",
      },
      {
        q: "Hoeveel stroom verbruikt een bouwdroger per dag?",
        a: "Dat hangt van het toestel af. De Boost neemt 0,75 kW op, de Performance 1,1 kW en de Ultimate 1,4 kW bij volle werking. De stroom komt uit uw eigen stopcontact en staat los van de huurprijs. De bouwkachels vragen een aparte 400 V-aansluiting.",
      },
      {
        q: "Leveren jullie ook in Swalmen en Maasniel?",
        a: "Ja, Swalmen, Maasniel, Herten en Asenray horen bij Roermond en vallen binnen ons leveringsgebied. Vermeld bij de boeking het volledige adres; daar stemmen we de rit op af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "weert",
    title: "Bouwdroger huren Weert, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Weert? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Weert",
    kicker: "Nederlands Limburg · over de grens bij Bocholt",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Weert grenst aan **Bocholt en Kinrooi** in Belgisch Limburg. De Zuid-Willemsvaart komt bij Bocholt over de grens en loopt door de stad. In het centrum staat de Sint-Martinuskerk, aan de rand ligt de IJzeren Man, een plas in het bos.",
      "Naast de stad horen ook Stramproy, Swartbroek, Tungelroy, Altweerterheide en Laar bij de gemeente. De ondergrond is **Kempens zand**, zoals aan de Belgische kant. Vanuit ons magazijn in Aartselaar is het ruim een uur rijden.",
    ],
    bouw: {
      kop: "Nieuwbouwwijken op zand en oudere huizen in de kernen",
      alineas: [
        "Rond het oude centrum liggen grote woonwijken en aan de randen nieuwbouw. In nieuwbouw gaat het vooral om **bouwvocht**: een dekvloer en vers pleisterwerk brengen samen honderden liters water in huis. Op zandgrond heeft u weinig last van grondwater, maar dat bouwvocht moet er toch uit.",
        "In het oude centrum en de kerkdorpen worden oudere woningen en boerderijen verbouwd, met **een nieuwe badkamer, vloer of zolder**. In een huis met dikke muren duurt drogen langer dan in nieuwbouw. In de lager gelegen delen bij de beken kan een kruipruimte vochtig zijn.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning**: 70 liter per dag, genoeg voor een benedenverdieping met een verse dekvloer." },
      { key: "ttk170", waarom: "Voor een verbouwde badkamer of zolder in het centrum: **compact en zuinig met 0,75 kW**, voor ruimtes tot ongeveer 250 m³." },
      { key: "radiaal2250", waarom: "Om de **dekvloer gelijkmatig te laten drogen**: 2 250 m³ per uur over de vloer breekt de vochtige luchtlaag die erboven blijft hangen." },
      { key: "teddh20", waarom: "Voor een verbouwing in Stramproy of Laar in de winter, in **een huis waar de verwarming nog niet werkt**. Deze kachel vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Levering in Weert: via Lommel, op afspraak",
      alinea:
        "Weert ligt voor ons vlak over de grens, via Lommel en Hamont of via Bocholt. U kiest een leverdatum bij het boeken, en wij spreken de levering met u af. De technicus brengt de toestellen binnen, zet ze op de juiste plek en **legt uit hoe u de condensafvoer controleert**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: haalbaar vanuit Weert",
      alinea:
        "Met **ruim een uur** rijden is Aartselaar vanuit Weert haalbaar, vooral als u toch richting Antwerpen moet. Vervoer elk toestel staand. Voor een volledige woning met meerdere toestellen is laten leveren de rustigere keuze.",
    },
    buren: ["nederweert", "cranendonck", "bocholt", "hamont-achel", "kinrooi"],
    faq: [
      {
        q: "Heb ik op zandgrond in Weert wel een bouwdroger nodig?",
        a: "Ja, als er een dekvloer of pleisterwerk is aangebracht. Zandgrond voorkomt vooral grondwaterproblemen, maar het water in de dekvloer en de muren komt van het bouwen zelf. Zonder droger blijft dat weken in huis hangen en moeten de vloerlegger of de schilder wachten.",
      },
      {
        q: "Werken jullie aan beide kanten van de grens bij Weert?",
        a: "Ja. We leveren in Weert en de kerkdorpen, en ook in de Belgische buurgemeenten zoals Bocholt en Kinrooi. Voor een Nederlands adres gebeurt de levering op afspraak, en de offerte vooraf laat zien wat huur en levering kosten.",
      },
      {
        q: "Hoe lang staat een bouwdroger in een nieuwbouwwoning?",
        a: "Dat hangt af van de dikte van de dekvloer, de hoeveelheid pleisterwerk en het seizoen. Een droogpakket loopt vaak enkele weken. Laat aan het eind het restvocht meten; is de dekvloer nog niet klaar, dan bekijken we samen een verlenging.",
      },
      {
        q: "Kan een toestel in een kamer blijven staan terwijl we er wonen?",
        a: "Ja. De Boost en de Performance kunnen in een bewoonde woning draaien; u hoort wel een constant geluid. Houd ramen en deuren van de ruimte dicht, anders haalt het toestel vocht uit de buitenlucht in plaats van uit de muren en de vloer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "maastricht",
    title: "Bouwdroger huren Maastricht, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Maastricht? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Maastricht",
    kicker: "Nederlands Limburg · stad aan de Maas",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Maastricht ligt **aan beide oevers van de Maas**: de oude binnenstad rond het Vrijthof op de westoever, Wyck aan de overkant. Ten zuiden van de stad ligt de Sint-Pietersberg, waar eeuwenlang **mergel** uit de berg is gehakt. De gangen van die winning lopen nog altijd kilometers door de berg.",
      "Die mergel ziet u terug in gevels, kerken en de oude vestingmuren. Daarnaast telt de stad veel negentiende-eeuwse baksteen, naoorlogse wijken en **studentenhuizen en appartementen** die per verdieping worden verbouwd. Vanuit ons magazijn in Aartselaar rijden we in ruim een uur naar Maastricht.",
    ],
    bouw: {
      kop: "Mergel, baksteen en kelders bij de Maas",
      alineas: [
        "Mergel is **een zachte, poreuze kalksteen**. Hij neemt veel water op, geeft het traag weer af en verdraagt geen te snelle droging. Een renovatie in een pand van mergel droogt u daarom gelijkmatig, zonder de ruimte op te stoken. De technicus meet bij de start hoe nat de muren zijn, zodat u weet waar u begint.",
        "In de lage delen van de binnenstad en in Wyck liggen **kelders dicht bij het grondwater** van de Maas. Na een natte periode of een lekkage blijft zo'n kelder lang vochtig. Op de verdiepingen van een studentenhuis of appartement gaat het eerder om een nieuwe dekvloer of pleisterwerk dat klaar moet zijn voor de volgende huurder.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een kamer of appartement hoog in een smal pand**: compact genoeg voor een steile trap, zuinig (0,75 kW) en op een standaard stopcontact." },
      { key: "ttk350", waarom: "Voor een volledige verdieping met **een nieuwe dekvloer**: 70 liter per dag in een ruimte tot ongeveer 400 m³." },
      { key: "revolution", waarom: "**Voor een koele kelder in Wyck of langs de Jeker**: een adsorptiedroger blijft ook bij lage temperatuur vocht uit de lucht halen." },
      { key: "ttv4500", waarom: "Blaast de vochtige luchtlaag weg van **een dikke muur van mergel of baksteen**, zodat die gelijkmatig droogt." },
    ],
    levering: {
      kop: "Leveren in Maastricht: op afspraak",
      alinea:
        "We rijden via de E313 en de A2 naar Maastricht en zijn ruim een uur onderweg. Levering is **op afspraak**: u kiest een leverdatum bij de boeking, en we bevestigen die met u, vaak samen met andere adressen in Zuid-Limburg. In de binnenstad gelden **venstertijden** en zijn de straten smal. Zeg daarom waar de bestelwagen kan stoppen; de technicus brengt een steekkar mee voor het laatste stuk.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: ruim een uur enkele reis",
      alinea:
        "Ons magazijn bij Antwerpen ligt ruim een uur rijden van Maastricht, dus heen en terug bent u **ruim twee uur** kwijt. Voor één toestel loont dat zelden. Laat u leveren, dan meet de technicus meteen hoe nat de muren zijn, en bij een oud pand is dat nuttige informatie.",
    },
    buren: ["meerssen", "valkenburg-aan-de-geul", "eijsden-margraten", "lanaken", "riemst"],
    faq: [
      {
        q: "Mag ik een muur van mergel snel droogstoken?",
        a: "Liever niet. Mergel is zacht en poreus. Droogt de buitenkant van de muur te snel terwijl de kern nat blijft, dan kan het oppervlak gaan afschilferen. Een condensdroger die de lucht rustig droog trekt, eventueel met een ventilator erbij, is voor zo'n muur de veilige aanpak.",
      },
      {
        q: "Hoe krijgen jullie een droger in een pand in de binnenstad?",
        a: "Met de bestelwagen zo dicht mogelijk bij de deur en daarna met een steekkar. Geef bij de boeking door of er een venstertijd geldt en hoe steil de trap is. Dan kiezen we een toestel dat de trap op kan en leveren we binnen het venster.",
      },
      {
        q: "Mijn studentenhuis moet droog zijn voor de nieuwe huurders. Lukt dat?",
        a: "Dat hangt af van wat er nat is. Vers pleisterwerk is met een droger vaak binnen enkele weken droog, een dekvloer heeft langer nodig. Vertel ons wanneer de kamers weer bewoond worden. Dan stemmen we het aantal toestellen daarop af en meten we bij het ophalen of het gelukt is.",
      },
      {
        q: "Waarom komt een Belgisch bedrijf naar Maastricht?",
        a: "Omdat Maastricht via de E313 en de A2 ruim een uur van ons magazijn in Aartselaar ligt. We spreken de leverdag met u af, en de offerte maakt vooraf duidelijk wat levering en huur kosten. Vragen? Mail of bel ons gerust, dan rekenen we het samen uit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "eijsden-margraten",
    title: "Bouwdroger huren Eijsden-Margraten, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Eijsden-Margraten? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Eijsden-Margraten",
    kicker: "Nederlands Limburg · tussen de Maas en het plateau",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Eijsden-Margraten ontstond in 2011 uit **twee gemeenten**, en dat ziet u nog aan het landschap. Eijsden ligt laag aan de Maas, met een kasteel en een oude dorpskern, en grenst aan het Belgische Wezet. Oostelijker ligt **het plateau van Margraten**, met dorpen als Cadier en Keer, Mheer en Noorbeek.",
      "In het zuiden grenst de gemeente aan de Voerstreek. Het is een landelijke gemeente met **oude hoeves van mergel en baksteen**, vakwerk in de kleinere kernen en nieuwbouwwijken uit de laatste decennia. Vanuit Aartselaar zijn we er in ruim een uur.",
    ],
    bouw: {
      kop: "Laag aan de Maas, hoog op het plateau",
      alineas: [
        "In Eijsden en de kernen langs de Maas ligt de grond laag en staat het grondwater hoog. Een kelder of benedenverdieping die na een natte winter of een lekkage nat staat, droogt daar traag. **Eerst de bron, dan de droger**: blijft er water van onderuit komen, dan ziet de technicus dat bij de plaatsing aan de meting.",
        "Op het plateau wordt vooral verbouwd: een hoeve die woning wordt, een schuur met een nieuwe dekvloer. **Dikke muren van mergel of breuksteen** houden na zo'n renovatie hun vocht lang vast. In een koude, ongeïsoleerde ruimte gaat het drogen zonder hulp bovendien erg langzaam.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een grote hoeve of schuur die woning wordt**: 110 liter per dag in een ruimte tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Brengt **een koude schuur op het plateau** op temperatuur, zodat de droger weer op volle capaciteit werkt. Let op: deze kachel vraagt krachtstroom (400 V)." },
      { key: "radiaal2250", waarom: "**Voor een natte vloer in een huis bij de Maas**: blaast gericht over de dekvloer, tot in de hoeken." },
      { key: "ttk350", waarom: "Voor een woning in een nieuwbouwwijk met nieuw pleisterwerk of een verse dekvloer: 70 liter per dag, tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Eijsden-Margraten: op afspraak",
      alinea:
        "We rijden via de E313 en de A2 tot voorbij Maastricht, ruim een uur onderweg. U kiest bij de boeking een leverdatum, en die stemmen we met u af; waar het kan, combineren we de rit met andere adressen in het Heuvelland. Ligt uw hoeve aan **een smalle holle weg** of op een onverhard erf, meld dat dan vooraf.",
    },
    afhalen: {
      kop: "Zelf afhalen: ver, maar het kan",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ruim een uur rijden, enkele reis. Moet u toch richting Antwerpen, dan kunt u een toestel meenemen. Een droger weegt **enkele tientallen kilo's** en moet rechtop in de auto. Voor een hoeve met meerdere toestellen is leveren de logische keuze.",
    },
    buren: ["maastricht", "valkenburg-aan-de-geul", "gulpen-wittem", "voeren", "wezet"],
    faq: [
      {
        q: "Werkt een bouwdroger in een verbouwde hoeve met dikke muren?",
        a: "Ja, maar het duurt langer dan in een nieuwbouwwoning. Dikke muren van mergel of breuksteen geven hun vocht traag af. Reken eerder op weken dan op dagen, en laat de technicus bij de start meten, zodat u later ziet hoeveel vocht er al uit is.",
      },
      {
        q: "Mijn kelder in Eijsden is vaak vochtig. Lost een droger dat op?",
        a: "Gaat het om vocht na een lekkage of een renovatie, dan wel. Komt het water telkens terug omdat het grondwater bij de Maas hoog staat, dan haalt een droger het weg zolang hij draait, maar het keert terug. De meting bij de plaatsing laat zien welk van de twee het is.",
      },
      {
        q: "Leveren jullie ook in kleine kernen als Mheer en Noorbeek?",
        a: "Ja, alle kernen van de gemeente vallen in ons leveringsgebied. Op de smalle wegen van het Heuvelland helpt het als u vooraf zegt waar de bestelwagen kan keren of even stilstaan. Vragen? Mail of bel ons gerust, dan bekijken we de route samen.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een schuur die woning wordt?",
        a: "Dat rekenen we uit op basis van het volume en wat er nat is: een dekvloer, pleisterwerk of allebei. Een grote, onverwarmde schuur vraagt vaak een droger met veel capaciteit en een kachel erbij, want onder 15 °C verliest een condensdroger rendement. De offerte toont dat vooraf.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "meerssen",
    title: "Bouwdroger huren Meerssen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Meerssen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Meerssen",
    kicker: "Nederlands Limburg · waar de Geul de Maas nadert",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Meerssen ligt **in het dal van de Geul**, net ten noordoosten van Maastricht. De oude kern draait rond de Basiliek van het Heilig Sacrament, en de Geul stroomt er vlak langs op weg naar de Maas. Ook Bunde, Ulestraten, Geulle en Rothem horen bij de gemeente.",
      "Meerssen ligt aan de A2 en de A79. Naast de oude dorpskernen staan er veel gezinswoningen uit de jaren zestig en later. Wie hier verbouwt, heeft meestal **een rijwoning in het dal** of een vrijstaand huis op de helling, en die hebben elk hun eigen vochtprobleem. De rit vanuit Aartselaar duurt ruim een uur.",
    ],
    bouw: {
      kop: "Het Geuldal onderaan, de lössheuvels erboven",
      alineas: [
        "In de lage delen van Meerssen ligt de Geul dichtbij. **In juli 2021 trad de rivier ook hier buiten haar oevers.** Wie daarna een huis moest drogen, weet dat het niet stopt bij het wegpompen: het vocht zit in de dekvloer en onderaan de muren, en dat moet eruit voor er opnieuw afgewerkt wordt.",
        "Op de hellingen richting Ulestraten en Bunde ligt **löss**, een fijne grond die bij hevige regen makkelijk wegspoelt. Daar gaat het vaker om nieuwbouw en verbouwingen: een badkamer met nieuw stucwerk, een uitbouw met een verse dekvloer. De planning van de aannemer is dan de reden om een droger te huren.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na wateroverlast in het Geuldal**: 110 liter per dag, om het meeste vocht weg te halen voor het dieper in de muren trekt." },
      { key: "radiaal2250", waarom: "Blaast gericht over **een natte dekvloer op de benedenverdieping**, waar het water na een overstroming het langst blijft zitten." },
      { key: "ttk170", waarom: "Voor **een badkamer of kamer met nieuw stucwerk** in een rijwoning: compact en op een standaard stopcontact." },
      { key: "ttk350", waarom: "Voor een uitbouw of een volledige verdieping in een huis op de helling: 70 liter per dag, in een ruimte tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Meerssen: vlak bij de A2",
      alinea:
        "Meerssen ligt vlak bij de A2, ruim een uur rijden vanaf Aartselaar. Levering is **op afspraak**: u kiest een leverdatum bij de boeking, en we stemmen die af met andere ritten in Zuid-Limburg. Gaat het om **waterschade**, beschrijf dan hoe hoog het water stond en welke vloeren nat werden. Dan brengt de technicus de juiste combinatie mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, aan de andere kant van de grens",
      alinea:
        "Vanuit Meerssen bent u ruim een uur onderweg naar ons afhaalpunt, heen en terug **meer dan twee uur**. Dat loont zelden. Bij levering staat het toestel meteen op de goede plek, en na de vochtmeting weet u hoe nat de vloer werkelijk is.",
    },
    buren: ["maastricht", "valkenburg-aan-de-geul", "beek", "beekdaelen", "stein"],
    faq: [
      {
        q: "Hoe weet ik of mijn dekvloer na wateroverlast droog genoeg is?",
        a: "Door te meten, niet door te voelen. Een dekvloer kan aan het oppervlak droog lijken terwijl hij dieper nog nat is. De technicus meet bij de plaatsing en bij het ophalen, en dat cijfer geeft u door aan de vloerlegger of de verzekeraar.",
      },
      {
        q: "Werken jullie ook in Bunde en Geulle?",
        a: "Ja. Bunde, Ulestraten, Geulle en Rothem horen bij Meerssen en vallen in ons leveringsgebied. Geef bij de boeking het volledige adres door, dan combineren we de rit met andere adressen in de buurt. Vragen? Mail of bel ons gerust, ook als u twijfelt over het aantal toestellen.",
      },
      {
        q: "Maakt een bouwdroger in een rijwoning veel lawaai?",
        a: "Een kleine bouwdroger maakt ongeveer het geluid van een koelkast. Zet hem op een stenen vloer in plaats van op hout, dan draagt het gebrom minder door. Hij moet dag en nacht draaien om goed te werken, dus kies de plek daarop.",
      },
      {
        q: "Wat moet ik doen voor de technicus komt na waterschade?",
        a: "Zorg dat het staande water en het slib uit de ruimte zijn. Haal natte vloerbedekking en meubels weg als dat lukt. Een droger is bedoeld voor het vocht dat in vloer en muren achterblijft, niet voor water dat nog op de vloer staat.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "valkenburg-aan-de-geul",
    title: "Bouwdroger huren Valkenburg aan de Geul, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Valkenburg aan de Geul? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Valkenburg aan de Geul",
    kicker: "Nederlands Limburg · het Geuldal en de mergelgrotten",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Valkenburg ligt **diep in het dal van de Geul**, onder een helling met de kasteelruïne. In die helling zitten de mergelgrotten, gangen die eeuwenlang zijn uitgehakt voor bouwsteen. Die mergel ziet u terug in oude panden in het centrum en in Houthem, Schin op Geul, Berg en Terblijt en Sibbe.",
      "Het centrum leeft van het toerisme, met **hotels, restaurants en winkels** dicht op elkaar. Daarbuiten is Valkenburg een woongemeente met nieuwbouwwijken en oudere boerderijen. In juli 2021 liep het centrum onder water toen de Geul buiten haar oevers trad. Vanuit Aartselaar zijn we in ruim een uur ter plaatse.",
    ],
    bouw: {
      kop: "Panden in het dal, mergel in de helling",
      alineas: [
        "Wat in het dal ligt, staat dicht bij de Geul. Een horecazaak of winkel die na wateroverlast weer open moet, heeft **een droogplan in weken** nodig, niet in maanden. Vloeren, muurvoeten en de ruimte onder een vaste bar houden het vocht het langst vast.",
        "Panden tegen de helling hebben een andere zorg: **mergel en grond tegen de achtermuur**. Na een renovatie met nieuwe gipsplaat of stucwerk wilt u weten of de muur droog is of dat er vocht uit de berg doorkomt. De technicus meet dat bij de plaatsing, zodat de afwerking niet op een natte ondergrond komt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hotel- of horecaverdieping in het centrum**: tot 110 liter per dag, in een ruimte tot ongeveer 600 m³." },
      { key: "revolution", waarom: "Droogt via slangen **onder een vaste bar, achter een voorzetwand of onder een zwevende vloer**, waar een gewone droger niet bij kan." },
      { key: "ttv4500", waarom: "Verplaatst 4 500 m³ lucht per uur door een lange, diepe zaak, zodat ook de achterste hoek meedroogt." },
      { key: "ttk170", waarom: "Voor een kamer in een woning op de helling die na een kleinere verbouwing opnieuw gestukt is: compact en zuinig." },
    ],
    levering: {
      kop: "Leveren in Valkenburg: buiten de drukste uren",
      alinea:
        "Via de E313, de A2 en de A79 zijn we in ruim een uur in het Geuldal. Levering is **op afspraak**. U kiest een leverdatum bij de boeking, en in het centrum zoeken we samen een moment buiten de drukte. Zeg erbij of het om **een zaak met openingsuren** gaat, dan plaatst de technicus de toestellen zo dat de doorgang vrij blijft.",
    },
    afhalen: {
      kop: "Zelf afhalen vanuit het Geuldal",
      alinea:
        "Naar Aartselaar is het ruim een uur rijden, dus met laden erbij kost een afhaling u **een halve dag**. Voor een woning met één toestel kan dat, als u toch die kant op moet. Een zaak die snel weer open wil, laat beter leveren: de toestellen komen samen, met een vochtmeting bij de start.",
    },
    buren: ["meerssen", "maastricht", "eijsden-margraten", "gulpen-wittem", "voerendaal"],
    faq: [
      {
        q: "Kan ik mijn zaak openhouden terwijl de drogers draaien?",
        a: "Vaak wel, als de toestellen buiten de looproute staan en de deuren en ramen van de droogruimte zoveel mogelijk dicht blijven. Een deel van de ruimte afschermen met folie werkt goed. Bespreek het bij de boeking, dan kiest de technicus de opstelling daarop.",
      },
      {
        q: "Mijn huis ligt tegen de mergelhelling. Is de muur ooit droog?",
        a: "Het bouwvocht van een renovatie krijgt u eruit. Vocht dat telkens uit de helling doorkomt, is een ander verhaal: daarvoor is een oplossing aan de muur zelf nodig. De meting bij de plaatsing en bij het ophalen laat zien of het vochtgehalte blijvend daalt.",
      },
      {
        q: "Wat is het voordeel van een adsorptiedroger na wateroverlast?",
        a: "Hij blaast droge lucht via slangen naar plekken die een gewone droger niet bereikt, zoals onder een zwevende vloer of achter een voorzetwand. Daardoor hoeft er soms minder opengebroken te worden. Hij werkt ook in koude ruimtes, waar een condensdroger rendement verliest.",
      },
      {
        q: "Leveren jullie ook in Schin op Geul en Berg en Terblijt?",
        a: "Ja, alle kernen van Valkenburg aan de Geul vallen in ons leveringsgebied, ook Houthem en Sibbe. We spreken de leverdag met u af en combineren de rit waar het kan met andere adressen in de buurt. Vragen? Mail of bel ons gerust, dan denken we mee over de opstelling.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gulpen-wittem",
    title: "Bouwdroger huren Gulpen-Wittem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gulpen-Wittem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gulpen-Wittem",
    kicker: "Nederlands Limburg · vakwerk in het Heuvelland",
    rit: { afstand: "circa 135 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Gulpen-Wittem ligt **midden in het Heuvelland**, waar de Gulp bij Gulpen in de Geul uitmondt. Bij de gemeente horen onder meer Gulpen, Wittem, Epen, Mechelen, Slenaken, Eys en Wijlre. Wittem is bekend om zijn klooster, Gulpen om zijn brouwerij.",
      "Het beeld wordt bepaald door **vakwerkhuizen en hoeves**: houten skeletten met leem of baksteen ertussen, op een onderbouw van mergel of breuksteen. Daartussen staan gewone woningen uit de twintigste eeuw. Vanuit Aartselaar rijden we er ongeveer anderhalf uur over.",
    ],
    bouw: {
      kop: "Vakwerk, leem en dorpen langs Geul en Gulp",
      alineas: [
        "Een vakwerkhuis vraagt **voorzichtig drogen**. Leem en hout reageren op te snel drogen met krimp en scheuren. Een droger staat hier daarom rustig en lang te draaien, niet in een opgestookte ruimte. De technicus meet bij de start en stemt de opstelling daarop af.",
        "In de dorpen langs de Geul en de Gulp liggen huizen en hoeves laag bij het water, en **in juli 2021 trad de Geul ook hier buiten haar oevers**. Na wateroverlast moeten vloeren en muurvoeten drogen voor er nieuwe afwerking op komt. Op de hellingen gaat het eerder om een verbouwde stal, een nieuwe badkamer of een dekvloer in een uitbouw.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een vakwerkhuis dat rustig moet drogen**: 70 liter per dag, ruim genoeg om zonder haast een hele verdieping te doen." },
      { key: "teddh20", waarom: "Brengt **een koude hoeve of verbouwde stal** op een temperatuur waarbij de droger goed werkt. Hij werkt op krachtstroom (400 V)." },
      { key: "radiaal2250", waarom: "Voor **een natte vloer in een huis langs de Geul**: blaast gericht over de dekvloer en tegen de muurvoet." },
      { key: "ttk170", waarom: "Voor een badkamer of zolderkamer in een woning in Gulpen of Wijlre: compact en makkelijk de trap op." },
    ],
    levering: {
      kop: "Leveren in Gulpen-Wittem: een rit het Heuvelland in",
      alinea:
        "Via de E313, de A2 en daarna de provinciale weg zijn we ongeveer anderhalf uur onderweg. Levering is daarom **op afspraak**: u kiest een leverdatum bij de boeking, en we combineren de rit waar mogelijk met andere adressen. Holle wegen en smalle dorpsstraten horen bij deze streek, dus zeg vooraf waar de bestelwagen kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar kost u een halve dag",
      alinea:
        "Met anderhalf uur rijden enkele reis bent u heen en terug **ruim drie uur** onderweg. Dan heeft zelf afhalen weinig zin. Laat ons leveren: de toestellen komen samen, worden geplaatst en ingesteld, en u krijgt een meting die bij een vakwerkhuis iets zegt.",
    },
    buren: ["vaals", "eijsden-margraten", "valkenburg-aan-de-geul", "simpelveld", "voeren"],
    faq: [
      {
        q: "Mag je een vakwerkhuis met een bouwdroger drogen?",
        a: "Ja, als het rustig gebeurt. Leem en hout krimpen bij te snel drogen, en dan ontstaan er kieren en scheuren. Een droger die lang en gelijkmatig draait, met de ramen dicht en zonder extra warmte boven een normale kamertemperatuur, is voor zo'n huis de goede aanpak.",
      },
      {
        q: "Hoe droog ik een verbouwde stal met een nieuwe dekvloer?",
        a: "Eerst de ruimte op temperatuur, dan drogen. Een onverwarmde stal is vaak te koud voor een condensdroger, die onder 15 °C rendement verliest. Met een kachel erbij werkt de droger veel beter. Hoe lang het duurt, hangt af van de dikte van de dekvloer; bij het ophalen meten we het resultaat.",
      },
      {
        q: "Komen jullie ook naar Epen, Mechelen en Slenaken?",
        a: "Ja, ook naar de kleinere kernen van de gemeente. Omdat het een lange rit is, spreken we de leverdag met u af en combineren we hem waar het kan met andere adressen in het Heuvelland. Vragen? Mail of bel ons gerust, ook over de aanpak van uw vakwerkhuis.",
      },
      {
        q: "Is een droger nuttig voor een hoeve die bij de Gulp ligt?",
        a: "Na een lekkage, een renovatie of wateroverlast wel. Staat de kelder of de benedenverdieping telkens vochtig door het grondwater bij de beek, dan helpt een droger zolang hij draait, maar de oorzaak blijft. De meting maakt dat verschil zichtbaar.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vaals",
    title: "Bouwdroger huren Vaals, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vaals? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vaals",
    kicker: "Nederlands Limburg · bij het Drielandenpunt",
    rit: { afstand: "circa 145 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Vaals ligt **in de uiterste zuidoosthoek van Nederland**, tegen de Duitse stad Aken. Op de Vaalserberg ligt het Drielandenpunt, waar Nederland, België en Duitsland samenkomen. Ook Lemiers en Vijlen horen bij de gemeente; Vijlen ligt hoog op het plateau.",
      "Door de ligging bij Aken wonen hier veel mensen die over de grens werken of studeren. U vindt er oudere panden in het centrum, appartementen en vrijstaande huizen op de hellingen. Het terrein is voor Nederland ongewoon steil, en dat ziet u aan **kelders en souterrains** die half in de helling liggen. Vanuit Aartselaar is het ongeveer anderhalf uur rijden.",
    ],
    bouw: {
      kop: "Hellingen, souterrains en bos dichtbij",
      alineas: [
        "**Een woning tegen de helling** heeft vaak een souterrain of kelder met één muur tegen de grond. Na een natte periode trekt daar vocht in, en na een verbouwing moet het bouwvocht eruit voor de afwerking. Die twee vragen een andere aanpak; de meting bij de plaatsing laat zien welke van de twee u hebt.",
        "Hoger, rond Vijlen en de Vaalserberg, ligt het bos dichtbij en blijft de lucht in herfst en winter lang vochtig. Een gerenoveerde kamer met nieuwe gipsplaat of een verse dekvloer droogt daar met een open raam nauwelijks. **Ramen dicht en een droger aan** werkt hier beter.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koud souterrain tegen de helling**: een adsorptiedroger blijft werken in een kelderkoude ruimte, waar een condensdroger het laat afweten." },
      { key: "ttk350", waarom: "Voor een vrijstaande woning op de helling met nieuw stucwerk of een dekvloer: 70 liter per dag, in een huis tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "Voor **een appartement in het centrum van Vaals**: compact, zuinig en op een standaard stopcontact." },
      { key: "teddh30", waarom: "Brengt **een onverwarmde verbouwing in Vijlen** in de winter boven 15 °C, de grens waaronder een condensdroger rendement verliest. Hij heeft een krachtstroomaansluiting van 400 V nodig." },
    ],
    levering: {
      kop: "Leveren in Vaals: de verste rit in Zuid-Limburg",
      alinea:
        "Vaals is voor ons de verste hoek van Zuid-Limburg: ongeveer anderhalf uur via de E313 en de A2, of via de E314 en de A76. Levering is **op afspraak**; u kiest een leverdatum bij de boeking, en we combineren de rit graag met andere adressen in de buurt. Staat uw huis aan **een steile oprit** of een smalle weg in Vijlen, zeg dan vooraf waar de bestelwagen kan staan.",
    },
    afhalen: {
      kop: "Afhalen vanuit Vaals: reken op een halve dag",
      alinea:
        "Naar ons magazijn in Aartselaar is het ongeveer anderhalf uur rijden, heen en terug dus **ruim drie uur**. Dat loont zelden voor een of twee toestellen. Bij levering plaatst de technicus ze meteen en meet hij hoe nat de muren zijn, ook in het souterrain.",
    },
    buren: ["gulpen-wittem", "simpelveld", "plombieres"],
    faq: [
      {
        q: "Mijn souterrain is altijd wat vochtig. Helpt een bouwdroger?",
        a: "Voor bouwvocht na een verbouwing of lekkage wel. Is het vocht er altijd, omdat de muur tegen de natte helling staat, dan houdt een droger het in toom zolang hij draait, maar de oorzaak zit in de muur. De meting bij plaatsing en ophalen laat zien wat er aan de hand is.",
      },
      {
        q: "Leveren jullie ook in Vijlen en Lemiers?",
        a: "Ja, beide horen bij Vaals en vallen in ons leveringsgebied. Op de smalle, steile wegen rond Vijlen helpt het als u vooraf zegt waar de bestelwagen kan stoppen en hoe ver het toestel nog gedragen moet worden. Vragen? Mail of bel ons gerust, ook over de bereikbaarheid van uw adres.",
      },
      {
        q: "Waarom droogt mijn verbouwing niet met de ramen open?",
        a: "Omdat de buitenlucht hier in najaar en winter zelf vochtig is. Wie dan ventileert, haalt bijna evenveel vocht binnen als hij buiten zet. Met de ramen dicht en een droger aan wordt het vocht uit de lucht gehaald en als water opgevangen.",
      },
      {
        q: "Hoe ver is Vaals van jullie magazijn?",
        a: "Ongeveer 145 kilometer, reken op anderhalf uur rijden. Daarom leveren we op een dag die we met u afspreken. De offerte maakt vooraf duidelijk wat huur en levering samen kosten, zodat u achteraf niet voor verrassingen staat.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beek",
    title: "Bouwdroger huren Beek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beek",
    kicker: "Nederlands Limburg · bij het vliegveld",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Beek ligt **tussen Maastricht en Sittard-Geleen**, aan de A2. Maastricht Aachen Airport ligt op het grondgebied van de gemeente. Naast Beek zelf horen Spaubeek, Neerbeek, Genhout en Geverik erbij, kernen op en tussen de lössheuvels van Zuid-Limburg.",
      "Het is **een woongemeente met een dorps karakter**: een oude kern rond de kerk, veel woningen uit de twintigste eeuw en nieuwere wijken. Veel bewoners werken in de omgeving, op het vliegveld of op het nabije chemiecomplex Chemelot. Vanuit Aartselaar zijn we in ruim een uur in Beek.",
    ],
    bouw: {
      kop: "Rijwoningen uit de vorige eeuw en een lössbodem",
      alineas: [
        "Veel woningen in Beek dateren uit de twintigste eeuw, en daar wordt nu volop gerenoveerd: een nieuwe keuken, een badkamer, een benedenverdieping met **een nieuwe dekvloer en vloerverwarming**. Het bouwvocht van die dekvloer moet eruit voor de vloerlegger komt, en zonder droger duurt dat al snel weken langer.",
        "**De lössbodem** in de heuvels spoelt bij hevige regen makkelijk uit, en water dat van de hellingen afloopt, zoekt de laagste plek. Een kelder of garage onderaan een helling kan daardoor na een stortbui nat staan. Dan gaat het om waterschade, en dat vraagt meer capaciteit dan een renovatie.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een benedenverdieping met een nieuwe dekvloer en vloerverwarming**: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Voert de vochtige lucht af uit **een grote, open woonkamer**, zodat de dekvloer overal even snel droogt." },
      { key: "ttk650", waarom: "**Na een stortbui die een kelder of garage onder water zette**: 110 liter per dag om het vocht snel weg te krijgen." },
      { key: "ttk170", waarom: "Voor een badkamerrenovatie op de verdieping van een rijwoning: compact, licht en op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Beek: dicht bij de A2",
      alinea:
        "Via de E313 en de E314, die na de Maas als A76 verdergaat, is Beek ruim een uur rijden. Levering is **op afspraak**: u kiest een leverdatum bij de boeking, en vaak combineren we de rit met andere adressen in de Westelijke Mijnstreek. Geef ook door **of er vloerverwarming ligt**, want dat bepaalt mee hoe we de dekvloer drogen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een rit over de grens",
      alinea:
        "Vanuit Beek is ons afhaalpunt ruim een uur rijden. Wie toch in de buurt van Antwerpen moet zijn, kan een toestel meenemen; reken op **enkele tientallen kilo's** per droger, rechtop vervoerd. Voor meerdere toestellen, of een dekvloer die gemeten moet worden, is leveren handiger.",
    },
    buren: ["stein", "sittard-geleen", "beekdaelen", "meerssen"],
    faq: [
      {
        q: "Mag de vloerverwarming aan terwijl de bouwdroger draait?",
        a: "Pas als de dekvloer daar oud genoeg voor is, en dan volgens het opstookprotocol van de installateur. Zodra het mag, helpt de warmte de droger, want warme lucht neemt meer vocht op. Zet de verwarming nooit op eigen houtje vol open op een verse dekvloer: dan kan hij scheuren.",
      },
      {
        q: "Mijn garage onderaan de helling liep onder na een stortbui. Wat nu?",
        a: "Eerst het water en het slib eruit, daarna drogen. Vertel bij de boeking hoe hoog het water stond en wat er nat werd, zoals de vloer, de muren of een wand van gipsplaat. Dan brengt de technicus een droger met voldoende capaciteit mee, en zo nodig een ventilator.",
      },
      {
        q: "Werken jullie ook in Spaubeek en Neerbeek?",
        a: "Ja, alle kernen van de gemeente Beek vallen in ons leveringsgebied, ook Genhout en Geverik. We spreken de leverdag met u af en combineren de rit waar het kan met adressen in Stein of Sittard-Geleen. Vragen? Mail of bel ons gerust, ook over de vloerverwarming.",
      },
      {
        q: "Hoe lang heeft een nieuwe dekvloer met een droger nodig?",
        a: "Dat hangt af van de dikte, het soort dekvloer en de temperatuur in huis. Met een droger rekent u eerder in weken dan in maanden. De technicus meet bij de start en bij het ophalen, en met dat cijfer beslist de vloerlegger wanneer hij kan leggen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "stein",
    title: "Bouwdroger huren Stein, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Stein? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Stein",
    kicker: "Nederlands Limburg · aan de Maas en de haven",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur" },
    intro: [
      "Stein ligt **aan de Maas**, die hier de grens met België vormt; aan de overkant ligt Maasmechelen. Tussen de rivier en de bebouwing loopt het Julianakanaal, met de haven van Stein. Aan de rand van het centrum staat de ruïne van de oude burcht.",
      "Ook Elsloo, Urmond, Berg aan de Maas en Meers horen bij de gemeente. Elsloo heeft een kasteel en ligt tegen **een steile helling naar de Maasvallei**; Urmond en Berg zijn oude dorpen aan het water. Omdat de E314 hier als A76 Nederland binnenkomt, zijn we vanuit Aartselaar in ongeveer een uur in Stein.",
    ],
    bouw: {
      kop: "De Maasvallei onderaan, het plateau erboven",
      alineas: [
        "In de lage delen langs de Maas zit het grondwater dicht onder het oppervlak. Oudere huizen in de dorpskernen hebben daar vaak een vochtige kelder of een benedenverdieping zonder isolatie. Wie zo'n huis renoveert, krijgt **nieuw stucwerk en de dekvloer** wel droog, maar moet weten welk vocht van de verbouwing komt en welk van onderuit.",
        "Op het plateau boven de steilrand staan de nieuwere wijken, met gezinswoningen die nu een volgende verbouwing krijgen: een uitbouw, een nieuwe badkamer, een zolder die slaapkamer wordt. Daar is **de planning de reden voor een droger**, omdat de vloerlegger of de schilder al ingepland staat.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning op het plateau met een nieuwe uitbouw of dekvloer**: 70 liter per dag, genoeg voor een volledige benedenverdieping." },
      { key: "teddh20", waarom: "Brengt **een koele kelder in Urmond of Berg aan de Maas** boven 15 °C, zodat de droger er goed werkt. Reken op een aansluiting voor krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor **een zolder die slaapkamer wordt**: compact genoeg voor een smalle zoldertrap, en op een standaard stopcontact." },
      { key: "radiaal2250", waarom: "Droogt gericht **een natte kelder- of garagevloer** in een huis dicht bij de rivier, tot in de hoeken." },
    ],
    levering: {
      kop: "Leveren in Stein: net over de Maas",
      alinea:
        "We rijden via de E313 en de E314 en steken bij Maasmechelen de Maas over: ongeveer een uur. Levering is **op afspraak**; u kiest een leverdatum bij de boeking, en vaak combineren we die rit met andere adressen in de buurt. In Elsloo zijn sommige straten **steil**, dus meld vooraf als de bestelwagen niet tot aan de deur kan.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: haalbaar vanuit Stein",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt ongeveer een uur rijden, dus heen en terug bent u **zo'n twee uur** onderweg. Voor één toestel kan dat passen. Voor een renovatie met een dekvloer die gemeten moet worden, laat u beter leveren.",
    },
    buren: ["sittard-geleen", "beek", "meerssen", "maasmechelen"],
    faq: [
      {
        q: "Mijn kelder in Urmond is vochtig. Komt dat door de Maas?",
        a: "Dat kan. In de lage delen bij de Maas en het kanaal staat het grondwater hoog, en een kelder zonder goede afdichting neemt dat op. Een droger helpt na een lekkage of verbouwing; bij vocht dat telkens terugkomt, ligt de oplossing in de kelder zelf. De meting laat het verschil zien.",
      },
      {
        q: "Past een droger op een zolder met een vlizotrap?",
        a: "De kleinste bouwdroger meestal wel: hij is compact en met twee mensen de trap op te dragen. Grotere toestellen zijn te zwaar en te groot voor een vlizotrap. Meld bij de boeking hoe de zolder bereikbaar is. Vragen? Mail of bel ons gerust, dan kijken we welk toestel past.",
      },
      {
        q: "Leveren jullie ook in Elsloo, op de steile helling?",
        a: "Ja, Elsloo hoort bij Stein en valt in ons leveringsgebied, net als Urmond, Berg aan de Maas en Meers. Op steile straten neemt de technicus een steekkar mee. Het helpt als u vooraf zegt waar de bestelwagen kan stoppen.",
      },
      {
        q: "Hoe snel droogt nieuw stucwerk met een bouwdroger?",
        a: "Een dunne laag stucwerk is in een verwarmde ruimte met een droger vaak na een week of twee klaar om te schilderen. Dikkere lagen of een koude ruimte vragen meer tijd. De meting bij het ophalen geeft de schilder een cijfer, en dat voorkomt bladderende verf.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heerlen",
    title: "Bouwdroger huren Heerlen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Heerlen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Heerlen",
    kicker: "Nederlands Limburg · het hart van Parkstad",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Heerlen is **de grootste stad van Parkstad**, en in de bebouwing ziet u twee verledens terug. Onder de binnenstad lag **het Romeinse Coriovallum**; de resten van het badhuis zijn te zien in het Thermenmuseum. In de twintigste eeuw bepaalde **de steenkoolmijnbouw** hoe de stad groeide, met **mijnwerkerskoloniën** rond de schachten en Hoensbroek en Heerlerheide als grote woonkernen.",
      "De mijnen sloten in de jaren zestig en zeventig. Sindsdien wordt er vooral **verbouwd en verduurzaamd**: koloniewoningen krijgen isolatie en een nieuwe badkamer, winkelpanden in het centrum worden appartementen. Vernast zit in Aartselaar bij Antwerpen, ongeveer anderhalf uur rijden, en levert hier **op een dag die we samen met u afspreken**.",
    ],
    bouw: {
      kop: "Koloniewoningen, mijnschade en kelders in de löss",
      alineas: [
        "Een **mijnwerkerswoning uit het interbellum** heeft dunne buitenmuren, vaak zonder spouw, en een vloer die direct op de grond ligt. Wie zo'n huis isoleert en opnieuw stuct, brengt **veel vocht in een klein volume**. Een compacte droger met een ventilator die de lucht langs de muren stuurt, haalt dat er gelijkmatig uit. **De technicus meet bij de start** hoeveel vocht er in de muren zit.",
        "In delen van Heerlen speelt **mijnschade**: scheuren en verzakkingen boven de oude mijngangen. **Een droger herstelt geen scheur.** Komt er na het herstel nieuw stucwerk of een nieuwe dekvloer, dan drogen wij dat. Blijft een kelder vochtig zonder dat er gebouwd is, zoek dan eerst de oorzaak: **de leemachtige löss** houdt rond een kelder lang water vast.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een koloniewoning** met kleine kamers en een smalle trap: compact, zuinig (0,75 kW) en op een standaard stopcontact, ook als de bewoners in het huis blijven." },
      { key: "ttv4500", waarom: "Een mijnwerkerswoning met **nieuwe binnenisolatie** droogt ongelijk: de buitenmuur blijft het langst nat. Deze ventilator stuurt de droge lucht precies daarheen." },
      { key: "ttk350", waarom: "Voor **een winkelpand in de binnenstad** dat appartementen wordt, of een woning in Hoensbroek met een nieuwe dekvloer over de hele benedenverdieping." },
      { key: "revolution", waarom: "Voor **een kelder onder een oud pand** die ook in de zomer koel blijft: een adsorptiedroger haalt ook bij lage temperatuur vocht uit de lucht." },
    ],
    levering: {
      kop: "Leveren in Heerlen: via de E314 en de A76, op een afgesproken dag",
      alinea:
        "We rijden over de E313 en de E314 naar Maasmechelen, waar de snelweg **over de Maas doorloopt als de A76** richting Heerlen. Reken op ongeveer anderhalf uur. **De leverdag spreken we samen af**, en waar het kan combineren we de rit met andere adressen in Parkstad. Ter plaatse zet **de technicus de toestellen op hun plek**, legt de afvoerslang naar een putje of wastafel en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een flinke rit",
      alinea:
        "Aartselaar ligt ongeveer anderhalf uur rijden van Heerlen, dus heen en terug bent u **zo'n drie uur onderweg**. Een droger weegt enkele tientallen kilo's en moet rechtop in de auto. Afhalen loont alleen als u toch in de buurt van Antwerpen moet zijn. Voor een volledige woning is **leveren en plaatsen** de eenvoudigste weg.",
    },
    buren: ["kerkrade", "landgraaf", "brunssum", "voerendaal", "simpelveld"],
    faq: [
      {
        q: "Kunnen jullie drogen na het herstel van mijnschade?",
        a: "Ja. Na het herstel van scheuren of een verzakte vloer komt er vaak nieuw stucwerk of een nieuwe dekvloer, en dat moet drogen voor er geschilderd of gelegd wordt. Wij meten bij de levering en bij het ophalen, zodat u een cijfer hebt voor de aannemer of de schade-expert.",
      },
      {
        q: "Mijn koloniewoning heeft geen spouwmuur. Wordt drogen dan lastiger?",
        a: "Een massieve muur neemt meer vocht op en geeft het trager af dan een spouwmuur. Vooral in de winter, als de buitenkant koud is, blijft de binnenkant langer nat. Een ventilator langs de muur en een stabiele binnentemperatuur helpen het meest; de technicus stelt de opstelling daarop af.",
      },
      {
        q: "Leveren jullie ook in Hoensbroek en Heerlerheide?",
        a: "Ja, in de hele gemeente, van de binnenstad tot Hoensbroek, Heerlerheide en de wijken aan de rand richting Voerendaal. Geef bij de boeking het exacte adres en eventuele bijzonderheden door, zoals een smalle steeg of een appartement zonder lift.",
      },
      {
        q: "Hoe weet ik of een vochtige kelder bouwvocht of grondvocht is?",
        a: "Bouwvocht neemt af zodra u droogt en komt niet terug. Grondvocht dat door de muur blijft komen, keert terug zodra het toestel uitgaat. De technicus meet bij de start en bij het ophalen; blijven de waarden gelijk, dan is er een bron die eerst aangepakt moet worden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kerkrade",
    title: "Bouwdroger huren Kerkrade, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kerkrade? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kerkrade",
    kicker: "Nederlands Limburg · Parkstad aan de Duitse grens",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Kerkrade ligt **pal tegen de Duitse grens**, die in de Nieuwstraat midden over de straat loopt: aan de overkant heet ze Neustraße en ligt Herzogenrath. Op de heuvel staat **de abdij Rolduc**, en in deze streek werd al eeuwen **steenkool gewonnen**. De Domaniale mijn in Kerkrade bleef tot eind jaren zestig in bedrijf.",
      "Naast het centrum horen **Chevremont, Bleijerheide, Eygelshoven** en Terwinselen bij de gemeente. De bebouwing volgt de mijngeschiedenis: rijen arbeiderswoningen, mijnkoloniën en naoorlogse wijken op de hellingen langs **de Worm**. Een droger moet er vaak **een steile straat op en een smalle trap door**. Vanuit Aartselaar zijn we ruim anderhalf uur onderweg.",
    ],
    bouw: {
      kop: "Hellingen, mijnkoloniën en oude kelders",
      alineas: [
        "Veel straten in Kerkrade **lopen steil op**, en een huis tegen een helling heeft vaak een kelder of souterrain dat aan de achterkant half in de grond zit. Daar **staat de muur tegen vochtige aarde**, en na een verbouwing duurt het langer dan elders voor stucwerk of een nieuwe vloer droog is. Een adsorptiedroger blijft in zo'n koele ruimte werken waar een condensdroger veel rendement verliest.",
        "Ook in Kerkrade is **mijnschade** een bekend gevolg van de oude mijnbouw: scheuren in gevels en vloeren die verzakt zijn. Na het herstel zit er **vers metselwerk, stucwerk of een nieuwe dekvloer** in het huis, en dan is drogen een gewone klus. **Wij meten voor en na**, zodat de aannemer weet wanneer hij verder kan.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor het souterrain tegen de helling**, waar de achtermuur in de grond staat en de temperatuur ook in de zomer laag blijft." },
      { key: "ttk350", waarom: "Voor **een arbeiderswoning in Chevremont of Bleijerheide** met een nieuwe dekvloer op de begane grond: 70 liter per dag, genoeg voor een volledig rijtjeshuis." },
      { key: "teddh20", waarom: "Een kleinere bouwkachel om **een koude kelder of aanbouw** in de winter op temperatuur te brengen, zodat de droger weer rendement haalt." },
      { key: "ttv4500", waarom: "Een huis met kamers op verschillende niveaus droogt ongelijk. Deze ventilator **duwt de droge lucht door de gang** tot in de verste kamer." },
    ],
    levering: {
      kop: "Leveren in Kerkrade: de leverdag plannen we samen",
      alinea:
        "We rijden **via Maasmechelen en de A76**, en de laatste kilometers over de Buitenring Parkstad. Omdat het een lange rit is, **leggen we de leverdag samen vast** en koppelen we hem waar mogelijk aan andere adressen in de buurt. Ligt het huis aan een steile straat of zonder parkeerplek voor de deur, meld dat bij de boeking; de technicus brengt de toestellen **met een steekwagen** naar binnen.",
    },
    afhalen: {
      kop: "Afhalen: alleen als u toch naar Antwerpen gaat",
      alinea:
        "Vanuit Kerkrade is Aartselaar **ruim anderhalf uur rijden**, dus met heen en terug gaat er een halve dag in. Combineert u het met een andere afspraak rond Antwerpen, dan kan het. Anders is **leveren de logische keuze**, ook omdat de opstelling in een souterrain meer uitmaakt dan het toestel zelf.",
    },
    buren: ["heerlen", "landgraaf", "simpelveld"],
    faq: [
      {
        q: "Kan een bouwdroger in een souterrain tegen de helling staan?",
        a: "Ja. Een souterrain dat half in de grond zit is koel en vaak vochtig, en daar werkt een adsorptiedroger beter dan een condensdroger. Belangrijk is dat de technicus eerst meet of het vocht uit de bouw komt of uit de grond; bij grondvocht is drogen alleen een tijdelijke oplossing.",
      },
      {
        q: "Wanneer kan de stukadoor of vloerlegger verder na herstel van mijnschade?",
        a: "Dat bepaalt het restvocht in het nieuwe werk, niet een vast aantal weken. Wij meten bij de levering en opnieuw bij het ophalen, en u krijgt die cijfers mee. Daarmee kan de vloerlegger of schilder zelf beoordelen of hij kan beginnen.",
      },
      {
        q: "Leveren jullie ook in Eygelshoven en Chevremont?",
        a: "Ja, in de hele gemeente Kerkrade, ook in Eygelshoven, Chevremont, Bleijerheide en Terwinselen. Geef bij de boeking door of er een trap is en of de wagen dicht bij de deur kan staan, dan houden we daar bij de planning rekening mee.",
      },
      {
        q: "Hoe lang blijft een droger staan in een oud arbeidershuis?",
        a: "Dat hangt af van de muren en de dikte van het nieuwe werk. Een massieve bakstenen muur geeft vocht trager af dan een moderne binnenwand, en in een koud huis gaat het nog langzamer. Daarom spreken we geen vaste termijn af maar meten we tot de waarden goed zijn.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "landgraaf",
    title: "Bouwdroger huren Landgraaf, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Landgraaf? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Landgraaf",
    kicker: "Nederlands Limburg · Schaesberg, Nieuwenhagen en Ubach over Worms",
    rit: { afstand: "circa 145 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Landgraaf ontstond in 1982 uit **Schaesberg, Nieuwenhagen en Ubach over Worms**, en is buiten Limburg vooral bekend van **Pinkpop** en van de indoorskibaan op **de Wilhelminaberg**, een oude steenberg uit de mijntijd. Die berg zegt iets over de gemeente: ook hier bepaalde **de mijnbouw** waar en hoe er gewoond werd.",
      "Langs **de Worm**, die een stuk van de grens met Duitsland vormt, liggen de oudere dorpskernen. Daartussen staan **mijnkoloniën, rijtjeshuizen uit de jaren vijftig en zestig** en nieuwere wijken. Het meeste werk is renovatie: isoleren, een nieuwe badkamer, een uitbouw met een verse dekvloer.",
    ],
    bouw: {
      kop: "Rijtjeshuizen uit de wederopbouw en de uitbouw erachter",
      alineas: [
        "Veel woningen in Landgraaf komen uit **de jaren vijftig en zestig**, toen de mijnen nog volop draaiden. Wie zo'n rijtjeshuis nu verbouwt, **breekt vaak de achtergevel open** voor een uitbouw of een grotere keuken. De nieuwe dekvloer ligt dan naast een oude vloer, en **het nieuwe deel moet droog zijn** voor er één doorlopende vloer overheen kan.",
        "In lager gelegen straten en vlak bij de beek kan **een kruipruimte of kelder vochtig blijven** zonder dat er gebouwd is. Drogen helpt dan alleen tijdelijk. De technicus meet bij de start en **zegt het u eerlijk** als het vocht uit de grond komt in plaats van uit het nieuwe werk.",
      ],
    },
    toestellen: [
      { key: "radiaal2250", waarom: "**Voor de dekvloer in een nieuwe uitbouw**: blaast laag over de vloer, zodat de onderste laag mee droogt en niet alleen het oppervlak." },
      { key: "ttk350", waarom: "Voor een volledig verbouwd rijtjeshuis met **nieuw stucwerk op de begane grond** en de eerste verdieping: 70 liter per dag." },
      { key: "ttk170", waarom: "Voor **een badkamer of zolderkamer** die apart verbouwd wordt; compact genoeg voor een steile trap naar boven." },
      { key: "ttv4500", waarom: "Waar de uitbouw aan het bestaande huis vastzit, **trekt deze ventilator de droge lucht** van de voorkamer tot achter in de keuken." },
    ],
    levering: {
      kop: "Leveren in Landgraaf: met de technicus tot binnen",
      alinea:
        "We rijden over de E313, de E314 en de A76, en de laatste kilometers over **de Buitenring Parkstad**: samen ruim anderhalf uur. **De leverdag kiezen we samen**, zodat u of de aannemer thuis is. De technicus zet de drogers neer, stelt ze in, legt de afvoer naar een putje of wastafel en **noteert de beginmeting**. Zo ziet u later hoeveel het vocht gezakt is.",
    },
    afhalen: {
      kop: "Zelf halen? Reken op een halve dag",
      alinea:
        "Tussen Landgraaf en Aartselaar zit **ruim anderhalf uur**, dus ophalen en terugbrengen kost u twee keer een halve dag. Voor een losse droger kan het als u toch richting Antwerpen rijdt. Houd er rekening mee dat het toestel **rechtop moet staan** tijdens het vervoer.",
    },
    buren: ["heerlen", "kerkrade", "brunssum"],
    faq: [
      {
        q: "Mag de vloer in mijn uitbouw doorlopen op de oude vloer als de dekvloer droog lijkt?",
        a: "Droog lijken is niet hetzelfde als droog zijn. Een dekvloer droogt van boven naar onder: de bovenkant voelt al droog terwijl er onderin nog vocht zit. Laat het restvocht meten voor de vloerlegger begint. Die meting doet onze technicus bij het ophalen.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een rijtjeshuis uit de jaren zestig?",
        a: "Voor een gemiddeld rijtjeshuis met nieuw stucwerk volstaat meestal één droger per bouwlaag, met een ventilator erbij als de begane grond doorloopt naar een uitbouw. De Calculator rekent het uit op basis van het volume en het materiaal.",
      },
      {
        q: "Helpt een bouwdroger tegen een vochtige kruipruimte?",
        a: "Tijdelijk wel, maar als het vocht uit de grond komt, keert het terug zodra het toestel uitgaat. Dan zijn ventilatie van de kruipruimte of een bodemafsluiting de oplossing. De technicus meet en vertelt u of drogen in uw geval zin heeft.",
      },
      {
        q: "Wat als mijn straat rond Pinkpop afgesloten is?",
        a: "Rond het festival kunnen wegen bij Megaland afgesloten zijn of druk staan. Kies dan liever een leverdag ervoor of erna; omdat we de dag toch samen afspreken, is dat eenvoudig te regelen. Meld het bij de boeking als uw adres in die zone ligt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "brunssum",
    title: "Bouwdroger huren Brunssum, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Brunssum? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Brunssum",
    kicker: "Nederlands Limburg · mijnstad aan de Brunssummerheide",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Brunssum groeide in de twintigste eeuw van een boerendorp uit tot een mijnstad rond **de Staatsmijn Hendrik**. Daar komen **de mijnkoloniën** vandaan, zoals Treebeek en de wijken rond Rumpen, met rijen gelijke woningen die nu één voor één verbouwd worden.",
      "Tegen de gemeente aan ligt **de Brunssummerheide**, een natuurgebied op zand. In dat deel is de bodem **zandiger dan de löss** elders in Zuid-Limburg, en dat merkt u aan hoe snel regenwater wegzakt en aan wat er in een kruipruimte gebeurt. Vanuit Aartselaar bij Antwerpen, ongeveer anderhalf uur rijden, **brengen wij de toestellen** en zetten ze op hun plek.",
    ],
    bouw: {
      kop: "Koloniewoningen en verbouwingen op zandgrond",
      alineas: [
        "Een **koloniewoning in Treebeek** is klein en overzichtelijk: twee huizen onder één kap of een korte rij, met een tuin erachter. Wie er **een aanbouw of een nieuwe keuken** in zet, brengt verse dekvloer en stucwerk in een paar kleine ruimtes. Een **compacte droger** met de binnendeuren open en een ventilator in de gang werkt daar beter dan een groot toestel in één kamer.",
        "Op zandgrond **trekt regenwater snel weg**, en een kruipruimte blijft er vaak droger dan op een leemachtige ondergrond. Wat dan overblijft is bouwvocht, en dat verdwijnt met drogen. Waar **scheuren door mijnschade** hersteld zijn, zit er nieuw werk in de gevel of de vloer: **ook dat meten we** voor het toestel weggaat.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een koloniewoning met kleine kamers**: compact genoeg voor een smalle trap en zuinig op een standaard stopcontact." },
      { key: "ttk350", waarom: "Voor **een aanbouw met verse dekvloer** en de keuken die erop aansluit: 70 liter per dag, bereik tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Laat de lucht **vlak over een nieuwe dekvloer** stromen, zodat de vloer gelijkmatig droogt en de bovenlaag niet als eerste klaar is." },
      { key: "teddh30", waarom: "Voor **een winterverbouwing zonder werkende verwarming**: brengt de ruimte op temperatuur zodat de droger blijft presteren. Vraagt 400 V." },
    ],
    levering: {
      kop: "Leveren in Brunssum: over de A76, op een dag in overleg",
      alinea:
        "Vanaf de A76 is het nog een kort stuk tot in Brunssum. **We spreken de leverdag samen met u af** en proberen de rit te combineren met andere adressen in Parkstad. De technicus **draagt de toestellen naar binnen**, kiest de plek waar de lucht het best rondgaat en laat zien hoe de afvoer werkt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, anderhalf uur verderop",
      alinea:
        "Zelf ophalen kan, maar **reken op ongeveer drie uur rijden** voor één keer heen en terug, en dat twee keer als u het toestel ook terugbrengt. Een droger weegt enkele tientallen kilo's en moet rechtop vervoerd worden. In een kleine auto past er één.",
    },
    buren: ["heerlen", "landgraaf", "beekdaelen"],
    faq: [
      {
        q: "Mijn koloniewoning is klein. Is een grote bouwdroger dan overdreven?",
        a: "Vaak wel. In kleine kamers werkt een compacte droger met een ventilator in de gang beter dan één zwaar toestel, omdat de lucht dan door het hele huis beweegt. Het volume bepaalt het toestel; de Calculator rekent dat voor u uit.",
      },
      {
        q: "Moet ik thuis zijn als de droger geleverd wordt?",
        a: "Iemand moet de technicus binnenlaten en laten zien waar de toestellen moeten staan. Dat mag ook de aannemer zijn. Omdat we de leverdag samen afspreken, kiest u een dag waarop er iemand aanwezig is.",
      },
      {
        q: "Kan het condenswater gewoon in de afvoer?",
        a: "Ja. Het is zuiver condenswater uit de lucht, zonder toevoegingen. De technicus legt de slang naar een putje, een wastafel of een douche; wie geen afvoer in de buurt heeft, kan een condenspomp bijhuren die het water ook naar een hoger gelegen afvoer pompt.",
      },
      {
        q: "Werkt een bouwdroger ook na een lekkage?",
        a: "Ja, het principe is hetzelfde: vocht uit de lucht halen zodat muren en vloeren het afgeven. Bij een lekkage telt elke dag. Vragen? Mail of bel ons gerust, dan zoeken we samen de eerste leverdag die past.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "simpelveld",
    title: "Bouwdroger huren Simpelveld, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Simpelveld? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Simpelveld",
    kicker: "Nederlands Limburg · heuvelland bij Bocholtz",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Simpelveld is **een kleine heuvellandgemeente** met twee hoofdkernen, Simpelveld en **Bocholtz**. Ze ligt tussen Parkstad en de grens met Aken, aan de rand van **het Zuid-Limburgse heuvelland**, met hellingen, holle wegen en weilanden met fruitbomen.",
      "Bekend is **de Miljoenenlijn**, de oude spoorlijn waarop vanuit Simpelveld een stoomtrein rijdt. De bebouwing is gemengd: **oude hoeves en gesloten boerderijen**, huizen in **kalksteen of baksteen**, en naoorlogse rijtjeshuizen uit de tijd dat ook hier mijnwerkers woonden.",
    ],
    bouw: {
      kop: "Hoeves, kalksteen en huizen op een helling",
      alineas: [
        "Een **gesloten hoeve** heeft dikke muren zonder vochtscherm en vaak een stal of schuur die tot woonruimte wordt verbouwd. **Het vocht in zulke muren is ouder dan de verbouwing**, en een nieuwe vloer op volle grond brengt er nog meer bij. De technicus meet bij de plaatsing hoeveel er uit het nieuwe werk komt en wat uit de muur zelf.",
        "**Kalksteen en mergel** nemen veel water op. Wie zo'n gevel binnen isoleert of opnieuw pleistert, droogt beter **langzaam en gelijkmatig**: te snel en te warm geeft spanning in de afwerking. Daarom zetten we in zo'n huis liever een droger met luchtbeweging bij een gewone binnentemperatuur dan een zware kachel op volle stand.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een stal of schuur die woning wordt**: een groot, open volume onder een hoge kap vraagt 110 liter per dag." },
      { key: "revolution", waarom: "Voor **een kelder onder een oude hoeve**, het hele jaar koel en vochtig; een adsorptiedroger blijft daar werken waar een condensdroger traag wordt." },
      { key: "ttk350", waarom: "Voor een woning in Bocholtz met **nieuw stucwerk of een nieuwe dekvloer**: 70 liter per dag, op een standaard stopcontact." },
      { key: "ttv4500", waarom: "In een huis met **dikke muren van kalksteen** stuurt deze ventilator de droge lucht langs het oppervlak, zodat de muur overal even snel opdroogt." },
    ],
    levering: {
      kop: "Leveren in Simpelveld: tot aan de hoeve",
      alinea:
        "De A76 eindigt bij Bocholtz aan de Duitse grens, zodat Simpelveld **vlot bereikbaar** is. Toch zijn we ruim anderhalf uur onderweg, dus **de leverdag leggen we samen vast**. Ligt het adres aan een smalle holle weg of op een erf met een poort, beschrijf de toegang dan bij de boeking. Zo weet de technicus vooraf waar hij kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen: alleen in combinatie met een andere rit",
      alinea:
        "Wie in Simpelveld woont, rijdt **ruim drie uur heen en terug** naar Aartselaar. Dat loont alleen als u toch naar de omgeving van Antwerpen moet. Voor een hoeve of een volledig huis **leveren en plaatsen wij**, omdat de juiste opstelling daar de droogtijd bepaalt.",
    },
    buren: ["kerkrade", "heerlen", "voerendaal", "gulpen-wittem"],
    faq: [
      {
        q: "Kan een muur van kalksteen of mergel te snel drogen?",
        a: "Ja. Mergel en kalksteen nemen veel water op, en wie ze met veel warmte forceert, kan haarscheurtjes in de afwerking krijgen. We drogen zo'n muur daarom met een droger en luchtbeweging bij een normale binnentemperatuur, en meten tussendoor of het tempo goed is.",
      },
      {
        q: "Komt de technicus ook op een erf achter een poort?",
        a: "Ja, zolang er een weg tot aan de poort is. Beschrijf bij de boeking hoe het erf bereikbaar is, of de poort open kan en of er een drempel of trap is. Een droger gaat met een steekwagen mee, ook over een erf met keien.",
      },
      {
        q: "Hoe lang staat een droger in een verbouwde schuur?",
        a: "In een schuur met dikke muren en een nieuwe vloer op volle grond is het eerder weken dan dagen. We spreken geen vaste duur af maar meten bij de start en bij het ophalen; zijn de waarden nog te hoog, dan blijft het toestel langer staan.",
      },
      {
        q: "Rijden jullie ook naar Bocholtz?",
        a: "Ja, Bocholtz hoort bij de gemeente Simpelveld en ligt vlak bij het eind van de A76, dus het grootste deel van de rit is snelweg. Geef bij de boeking het adres op, dan plannen we de leverdag samen met u in.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "voerendaal",
    title: "Bouwdroger huren Voerendaal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Voerendaal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Voerendaal",
    kicker: "Nederlands Limburg · Kunrade, Klimmen en Ubachsberg",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Voerendaal ligt **op de overgang van Parkstad naar het heuvelland**, tussen Heerlen en Valkenburg. Bij de gemeente horen **Voerendaal, Klimmen, Ubachsberg en Kunrade** en een reeks kleine gehuchten, met akkers op **lössgrond** en hellingen die naar het zuiden oplopen. Ubachsberg ligt hoog op het plateau.",
      "In **Kunrade** werd **de Kunradersteen** gewonnen, een grijze kalksteen waarmee veel oude huizen, muren en kerken in de omgeving gebouwd zijn. Rond de dorpen staan **kastelen en grote hoeves**, waaronder kasteel Cortenbach, en verder vooral vrijstaande woningen en boerderijen.",
    ],
    bouw: {
      kop: "Kunradersteen, hoeves en woningen op löss",
      alineas: [
        "**Kunradersteen** is een harde kalksteen, maar een muur ervan is dik en heeft meestal geen spouw. Wie zo'n huis aan de binnenkant isoleert, sluit vocht in tussen de steen en de nieuwe wand. **Eerst drogen, dan dichtzetten** voorkomt schimmel achter de voorzetwand, en de technicus meet waar de muur nog nat is.",
        "**Löss** is een fijne, leemachtige grond die water goed vasthoudt. Een **nieuwe vloer op volle grond** in een oude hoeve, of een kelder in zo'n bodem, blijft daardoor langer vochtig dan op zand. In de winter helpt dan een kachel naast de droger, en een eerlijke meting laat zien of er vocht uit de grond blijft komen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "Voor **een vrijstaande woning in Klimmen of Voerendaal** met nieuwe dekvloer en stucwerk: 70 liter per dag, bereik tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor **een hoeve die verbouwd wordt**, met grote ruimtes en dikke muren die veel vocht vasthouden." },
      { key: "teddh30", waarom: "Ubachsberg ligt hoog en **een onverwarmde verbouwing koelt er in de winter snel af**. Deze kachel houdt de ruimte op een temperatuur waarbij de droger rendeert." },
      { key: "ttv4500", waarom: "Voor de voorzetwand geplaatst wordt, zorgt deze ventilator dat de lucht **langs de kale muur van Kunradersteen** blijft stromen tot alles dicht mag." },
    ],
    levering: {
      kop: "Leveren in Voerendaal: van de A76 de heuvels in",
      alinea:
        "We rijden over de E313, de E314 en de A76 tot bij Heerlen, en dan **de heuvels in**: ongeveer anderhalf uur. **De leverdag spreken we samen af.** Op het platteland helpt het als u aangeeft **waar de wagen kan staan** en of er een erf of oprit is. De technicus plaatst de toestellen, sluit de afvoer aan en meet bij de start.",
    },
    afhalen: {
      kop: "Zelf afhalen kost een halve dag",
      alinea:
        "Van Voerendaal naar Aartselaar en terug is **ongeveer drie uur rijden**. Voor één droger die u zelf neerzet kan het, als u toch in de buurt van Antwerpen bent. Een hoeve of een volledige woning **laat u beter door ons plaatsen**.",
    },
    buren: ["heerlen", "simpelveld", "valkenburg-aan-de-geul", "beekdaelen", "gulpen-wittem"],
    faq: [
      {
        q: "Mag ik binnenisolatie plaatsen tegen een muur van Kunradersteen die nog vochtig is?",
        a: "Liever niet. Vocht dat achter een voorzetwand opgesloten zit, kan nergens meer heen en geeft later schimmel of loszittende afwerking. Laat de muur eerst drogen en meten; pas als de waarden goed zijn, zet de aannemer de wand dicht.",
      },
      {
        q: "Werkt een bouwdroger in een koude hoeve in Ubachsberg?",
        a: "Wel, maar niet goed zonder warmte. Onder ongeveer 15 °C verliest een condensdroger veel rendement. In een onverwarmde hoeve zetten we er daarom een elektrische bouwkachel bij, of een adsorptiedroger als de ruimte koel moet blijven.",
      },
      {
        q: "Wat als de muren op de geplande einddatum nog niet droog zijn?",
        a: "Dan beslist de meting, niet de kalender. De technicus meet bij het ophalen; zijn de waarden nog te hoog, dan bespreken we samen hoe lang het toestel nog blijft staan. Vragen? Mail of bel ons gerust.",
      },
      {
        q: "Hoe vindt de technicus een adres in een klein gehucht?",
        a: "Geef bij de boeking het adres en, als dat nodig is, een korte beschrijving of een locatiepin. Veel gehuchten rond Voerendaal liggen aan smalle wegen; met een goede beschrijving staat de technicus meteen aan de juiste oprit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beekdaelen",
    title: "Bouwdroger huren Beekdaelen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beekdaelen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beekdaelen",
    kicker: "Nederlands Limburg · Nuth, Schinnen en Onderbanken",
    rit: { afstand: "circa 130 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Beekdaelen bestaat sinds 2019 en ontstond uit **Nuth, Schinnen en Onderbanken**. Het is **een landelijke gemeente van dorpen**: Nuth, Schinnen, Schinveld, Amstenrade, Oirsbeek, Merkelbeek en een rij kleinere kernen, tussen Sittard-Geleen en Parkstad.",
      "Het landschap is **glooiend en ligt op löss**, met de beekdalen die de gemeente haar naam gaven, waaronder dat van **de Geleenbeek**. In Amstenrade staat een kasteel, en in het noorden grenzen **de Schinveldse bossen** aan Duitsland. Gebouwd wordt er vooral in de dorpen: **een verbouwde boerderij, een uitbouw, een nieuwe woning op een vrij kavel**.",
    ],
    bouw: {
      kop: "Boerderijen in het beekdal en nieuwbouw op een vrij kavel",
      alineas: [
        "Een **boerderij langs de beek** ligt vaak lager dan de rest van het dorp en heeft muren zonder vochtscherm. Wordt de stal een woonruimte, dan komt er **een nieuwe vloer op volle grond** en vers pleisterwerk tegen oude baksteen. Die combinatie droogt traag, en in het voor- en najaar helpt het om de ruimte warm te houden zodat de droger blijft trekken.",
        "Bij **een nieuwe woning op een vrij kavel** zit het vocht in de dekvloer en het stucwerk, niet in oude muren. Daar is het vooral een kwestie van **tijd en luchtbeweging**: drogers met de ramen dicht, een radiaalventilator over de vloer en een meting die zegt wanneer de vloerlegger kan beginnen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "Voor **een stal of schuur die bij de woning getrokken wordt**: groot volume, oude muren en veel vocht in één keer." },
      { key: "radiaal2250", waarom: "**Voor de dekvloer in een nieuwbouwwoning**: laag over de vloer geblazen, zodat het vocht ook uit de onderste centimeters komt." },
      { key: "ttk350", waarom: "Voor een woning in Nuth of Schinnen met **nieuw stucwerk en een nieuwe vloer**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "Voor **een koele ruimte in een oude boerderij** die in het voorjaar of najaar te koud is om goed te drogen; de kachel brengt ze op temperatuur." },
    ],
    levering: {
      kop: "Leveren in Beekdaelen: vlak langs de A76",
      alinea:
        "De A76 loopt **dwars door de gemeente**, en daarmee is Beekdaelen voor ons een van de vlotter bereikbare adressen in Zuid-Limburg: bijna anderhalf uur rijden. **De leverdag plannen we in overleg.** Op een bouwplaats zonder huisnummer helpt **een locatiepin**. Ter plaatse zet de technicus de toestellen neer en meet de dekvloer bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna drie uur heen en terug",
      alinea:
        "Ook al ligt Beekdaelen aan de snelweg, Aartselaar is **bijna anderhalf uur** verderop. Wie toch richting Antwerpen moet, kan een losse droger meenemen. Vervoer hem rechtop en reken op enkele tientallen kilo's per toestel.",
    },
    buren: ["sittard-geleen", "beek", "brunssum", "heerlen", "voerendaal"],
    faq: [
      {
        q: "Hoe weet ik wanneer de dekvloer in mijn nieuwe woning klaar is voor parket?",
        a: "Door te meten. De leverancier van het parket of de pvc geeft een maximaal restvocht op, en daar houdt de vloerlegger zich aan. Wij meten bij de levering en bij het ophalen en geven u de waarden, zodat u niet hoeft te gissen.",
      },
      {
        q: "Ik woon in Schinveld. Leveren jullie daar ook?",
        a: "Ja, in alle kernen van Beekdaelen: Schinveld, Nuth, Schinnen, Amstenrade, Oirsbeek, Merkelbeek en de kleinere dorpen. Geef bij de boeking het volledige adres; we combineren de rit graag met andere adressen in de buurt.",
      },
      {
        q: "Is een oude boerderij met vochtige muren te drogen?",
        a: "Het bouwvocht uit nieuw werk wel. Vocht dat uit de grond optrekt in een muur zonder vochtscherm, komt na het drogen terug. De technicus meet en vertelt u welk deel een droger oplost en waarvoor u een andere aanpak nodig hebt.",
      },
      {
        q: "Heb ik krachtstroom nodig voor een bouwdroger?",
        a: "Voor een condensdroger niet: die draait op een standaard stopcontact en vraagt naargelang het model 0,75 tot 1,4 kW. Een elektrische bouwkachel van 20 of 30 kW vraagt wel een krachtstroomaansluiting van 400 V; dat bespreken we vooraf, zodat er op de bouwplaats geen verrassing is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sittard-geleen",
    title: "Bouwdroger huren Sittard-Geleen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sittard-Geleen? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sittard-Geleen",
    kicker: "Nederlands Limburg · Westelijke Mijnstreek, tegen de Maas",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Sittard-Geleen ontstond in 2001 uit **Sittard, Geleen en Born**. Sittard is een oude vestingstad met een marktplein en smalle straten binnen de vroegere wallen. Geleen groeide met de Staatsmijn Maurits; op dat terrein ligt nu het chemiecomplex **Chemelot**. Born ligt aan het Julianakanaal en de Maas.",
      "De gemeente ligt in **de smalle strook van Nederland** tussen België en Duitsland. Aan de oostkant grenst ze aan het Duitse Selfkant, en over de Maas ligt het Belgische Maasmechelen. Vanuit Aartselaar rijden we over de E313 en de E314 en zijn we in ruim een uur ter plaatse.",
    ],
    bouw: {
      kop: "Vestingpanden, mijnwerkerswijken en dorpen aan de Maas",
      alineas: [
        "In de binnenstad van Sittard staan oude panden, soms met vakwerk, en kelders onder de straat. Wie er een winkel met bovenwoning verbouwt, krijgt **nieuw stucwerk in hoge, smalle ruimtes** en een kelder die zelden helemaal droog is. In zo'n kelder werkt een adsorptiedroger beter dan een condensdroger.",
        "Geleen heeft mijnwerkerswijken zoals Lindenheuvel, met rijtjeshuizen die nu verduurzaamd worden. In de dorpen langs de Maas, zoals Grevenbicht en Obbicht, ligt de grond lager en kan een kelder of kruipruimte na een natte winter vochtig zijn. **De technicus meet eerst** of het om bouwvocht gaat of om water van buiten.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor de kelder onder een pand in de Sittardse binnenstad**: koel en vochtig, en daar blijft een adsorptiedroger rendement halen." },
      { key: "ttk170", waarom: "Voor **een bovenwoning boven een winkel**, bereikbaar via een smalle trap: compact, op een standaard stopcontact en stil genoeg als beneden de winkel open is." },
      { key: "ttk350", waarom: "Voor **een rijtjeshuis in Geleen** dat geïsoleerd wordt en nieuw stucwerk krijgt, of een nieuwbouwwoning in Born met een verse dekvloer." },
      { key: "ttv4500", waarom: "In **een smal, diep pand** komt de droge lucht niet vanzelf tot achteraan. Deze ventilator stuurt ze door de gang tot in de achterbouw." },
    ],
    levering: {
      kop: "Leveren in Sittard-Geleen: over de Maas bij Maasmechelen",
      alinea:
        "Via de E313 en de E314 zijn we in ruim een uur aan de Nederlandse kant van de Maas. Levering is **op afspraak**: u kiest een leverdatum bij de boeking, en we stemmen de rit af op uw planning. In de binnenstad van Sittard is laden en lossen soms beperkt. Zeg daarom waar het pand ligt, dan zet de technicus de bestelwagen zo dicht mogelijk bij de deur.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: ruim een uur rijden",
      alinea:
        "Omdat de rit bijna helemaal over de snelweg gaat, is zelf afhalen **haalbaarder dan vanuit Parkstad**. Toch bent u heen en terug al snel meer dan twee uur kwijt. Voor één droger kan het; voor een kelder of een volledig pand plaatsen we liever zelf.",
    },
    buren: ["stein", "beek", "beekdaelen", "echt-susteren", "maasmechelen"],
    faq: [
      {
        q: "Mag een bouwdroger draaien in een pand waar beneden een winkel open is?",
        a: "Ja. Een compacte condensdroger maakt ongeveer het geluid van een koelkast en draait op een standaard stopcontact. Zet hem op de verdieping die verbouwd wordt, met de deur dicht, dan merkt de winkel er nauwelijks iets van.",
      },
      {
        q: "Is mijn kelder in Grevenbicht vochtig door de Maas?",
        a: "Dat kan, maar alleen een meting geeft uitsluitsel. Bouwvocht verdwijnt met drogen; vocht dat bij hoog water of een hoge grondwaterstand door de muur komt, keert terug. De technicus meet bij de start en vertelt u wat een droger in uw kelder kan doen.",
      },
      {
        q: "Rijden jullie naar alle kernen, ook Born en Munstergeleen?",
        a: "Ja, de hele gemeente: Sittard, Geleen, Born, Munstergeleen, Limbricht, Grevenbicht, Obbicht en de andere dorpen. Geef het adres op bij de boeking. Vragen? Mail of bel ons gerust, dan plannen we de rit samen.",
      },
      {
        q: "Wat kost een bouwdroger huren in Sittard-Geleen?",
        a: "Een los toestel heeft een dagprijs; voor een droogpakket rekenen we vooraf een vaste prijs uit op basis van het volume en het materiaal. Levering, plaatsing en ophaling staan in de offerte, zodat u vooraf weet waar u aan toe bent. Op de site kunt u meteen een prijs berekenen.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
