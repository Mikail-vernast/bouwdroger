import type { Gemeente, GemeenteFaq } from "@/data/gemeenten";

type Advies = {
  title: string;
  description: string;
  intro: string;
  kop: string;
  alineas: string[];
  vraag: GemeenteFaq;
  link: string;
  label: string;
};

/** Alleen voor de Nederlandstalige plaats. Dezelfde vraag verschijnt in de FAQ en in JSON-LD. */
export function metStadsadvies(bron: Gemeente, advies: Advies): Gemeente {
  return {
    ...bron,
    title: advies.title,
    description: advies.description,
    intro: [advies.intro],
    bouw: { kop: advies.kop, alineas: advies.alineas },
    faq: [advies.vraag, ...bron.faq.filter(({ q }) => q !== advies.vraag.q)],
  };
}

export const stadsadvies: Partial<Record<string, Advies>> = {
  gent: {
    title: "Bouwdroger huren in Gent | Prijzen en levering per postcode",
    description: "Bouwdroger huren in Gent? Vergelijk afhalen met levering in Gent, Drongen en Mariakerke. Bereken uw droogpakket met plaatsing en vochtmetingen.",
    intro: "Van een appartement in de Gentse binnenstad tot een renovatie in Drongen. **Kies de postcode van uw werf** om de transportkosten te vergelijken. U kunt ook zelf een bouwdroger afhalen in Aartselaar.",
    kop: "Een bouwdroger laten leveren in de Gentse binnenstad",
    alineas: [
      "Ligt uw werf in een autovrij gebied? Geef de straat en de bereikbare ingang door. Bij een winkel met een appartement erboven kan de toegang voor de bestelwagen aan de achterkant liggen. Spreek ook voor de ophaling af wie de deur opent.",
      "Meet de liftdeur en geef het aantal trappen door. Ligt de dichtstbijzijnde afvoer in een andere ruimte of hoger dan de droger? Vermeld het hoogteverschil en de afstand zodat we kunnen nagaan of een condenspomp nodig is.",
    ],
    vraag: {
      q: "Welke postcode gebruik ik voor een werf in Gentbrugge of Drongen?",
      a: "Gebruik het leveradres van de werf. Voor Gentbrugge is dat 9050, voor Drongen 9031. Met 9000 berekent u het vervoer naar Gent-centrum. In de tabel kunt u de bedragen voor de verschillende postcodes vergelijken.",
    },
    link: "https://stad.gent/nl/mobiliteit-openbare-werken/vergunningen-mobiliteit-en-parkeren/vergunningen-autovrij-gebied",
    label: "Controleer de toegang tot het autovrij gebied bij Stad Gent",
  },
  hasselt: {
    title: "Bouwdroger huren in Hasselt | Prijs, plaatsing en meting",
    description: "Bouwdroger huren in Hasselt? Bekijk de leverkosten per postcode en de werffoto’s van een woning waar we chape en pleisterwerk samen droogden.",
    intro: "Pas gechapt en gepleisterd in Hasselt? **Noteer per verdieping de oppervlakte en de laagdiktes.** Daarmee berekenen we uw droogpakket. Bekijk ook de opstelling in een Hasseltse woning met meerdere verdiepingen.",
    kop: "Hoe we chape en pleisterwerk in Hasselt samen droogden",
    alineas: [
      "Bij de trappenhal plaatsten we een bouwdroger met een ventilator. Een tweede ventilator bracht de lucht in de gang in beweging. In de kamer onder het dak stond een aparte condensdroger.",
      "De lucht in de leefruimte kan al droog aanvoelen terwijl er nog vocht in de dekvloer zit. Daarom volgden we de droging met vochtmetingen. Meld bij uw aanvraag waar de vloerder of schilder het eerst aan de slag wil.",
    ],
    vraag: {
      q: "Welke gegevens zijn nodig als de chape en het pleisterwerk op andere dagen zijn geplaatst?",
      a: "Geef voor elk materiaal de plaatsingsdatum, de laagdikte en de betrokken kamers door. Bezorg ons ook de voorschriften van uw aannemer. Zo kunnen we het startmoment en de opstelling per verdieping bespreken.",
    },
    link: "/realisaties/chape-pleisterwerk-drogen-hasselt",
    label: "Bekijk de opstelling en de werffoto’s in Hasselt",
  },
  "antwerpen-stad": {
    title: "Bouwdroger huren in Antwerpen stad | Huur en transport",
    description: "Bouwdroger huren in Antwerpen of een district? Vergelijk levering met afhaling in Aartselaar en bekijk hoe we een kelder en een kamer droogden.",
    intro: "Een toestel nodig in Antwerpen, Berchem of Merksem? **Vergelijk een week zelf afhalen in Aartselaar met levering op uw werf.** De voorbeeldprijs hieronder geldt voor postcode 2000.",
    kop: "Water in de kelder én de kamer ernaast in Antwerpen",
    alineas: [
      "Na een lek in een Antwerpse woning was ook de kamer naast de kelder getroffen. We bekeken waar het water was doorgedrongen en volgden beide ruimtes op tijdens het drogen.",
      "Maak bij een vergelijkbaar lek een schets met de plaats van het lek, de natte wanden en de doorgang tussen de kamers. Geef ook aan of de kelder via de woning of via een afzonderlijke trap bereikbaar is.",
    ],
    vraag: {
      q: "Geldt de prijs voor 2000 Antwerpen ook in een district?",
      a: "Het huurtarief voor hetzelfde losse toestel blijft gelijk. De transportkosten volgen het adres van uw werf. Vul daarom de postcode van het district in bij de berekening of haal het toestel zelf af in Aartselaar.",
    },
    link: "/realisaties/kelder-en-kamer-drogen-antwerpen",
    label: "Bekijk de kelder en de aangrenzende kamer in Antwerpen",
  },
  "brussel-stad": {
    title: "Bouwdroger huren in Brussel stad | Huur na waterschade",
    description: "Bouwdroger nodig in Brussel stad? Bekijk de weekprijs voor 1000 Brussel en lees hoe Vernast de vloer en wanden na een badkamerlek liet drogen.",
    intro: "Waterschade in een Brussels appartement? **Geef ook de aangrenzende kamers en de verdieping door.** Hieronder vindt u de prijs voor een losse droger op postcode 1000 en een voorbeeld van een badkamer in Brussel.",
    kop: "Na waterschade in een Brusselse badkamer",
    alineas: [
      "Bij deze badkamer zat er vocht in de vloeropbouw en in de muren naast het tegelwerk. We brachten de getroffen zones in kaart, plaatsten de drogers en controleerden het verloop met vochtmetingen.",
      "Is er ook een vochtplek op het plafond van de benedenbuur? Vraag de bewoner of syndicus of er toegang mogelijk is voor de controle. Een foto van de plek en een plattegrond helpen om beide verdiepingen te vergelijken.",
    ],
    vraag: {
      q: "Wat spreek ik vooraf af met de syndicus voor de levering?",
      a: "Controleer welke ingang en lift we mogen gebruiken. Noteer de naam op de bel en wie de deur opent. Geef ook door of de toegang tot de getroffen verdieping op bepaalde uren beperkt is.",
    },
    link: "/realisaties/badkamer-drogen-brussel",
    label: "Bekijk de aanpak van de waterschade in Brussel",
  },
  brugge: {
    title: "Bouwdroger huren in Brugge | Weekprijs en kelderdroging",
    description: "Vergelijk de huurprijs met en zonder levering in Brugge. Bekijk hoe we een gewelfde kelder droogden en welke afmetingen u vooraf kunt doorgeven.",
    intro: "Wilt u een kelder in Brugge drogen? **Meet het smalste punt van de keldertrap** en kijk waar het condenswater weg kan. Bekijk de weekprijs of vraag een droogpakket met plaatsing aan.",
    kop: "Een gewelfde kelder met een biljarttafel in Brugge",
    alineas: [
      "In deze ingerichte kelder wezen de vochtmetingen op te hoge luchtvochtigheid. We combineerden bouwdroging met schimmelsanering en betere ventilatie. Op de foto’s ziet u hoeveel ruimte er onder het gewelf beschikbaar was.",
      "Bij een gewelf varieert de vrije hoogte. Geef de breedte en lengte van de kelder door, de hoogte in het midden én die langs de wand. Vermeld ook welke meubels blijven staan en waar u een afvoer hebt.",
    ],
    vraag: {
      q: "Hoe bereken ik de ruimte onder een keldergewelf?",
      a: "Teken de doorsnede met de laagste en de hoogste plafondhoogte of stuur een foto met de maten. Wie overal met de hoogte van het hoogste punt rekent, overschat het volume onder het gewelf.",
    },
    link: "/realisaties/kelder-drogen-brugge",
    label: "Bekijk het gewelf en de inrichting van de Brugse kelder",
  },
  oostende: {
    title: "Bouwdroger huren in Oostende | Prijs en pleister drogen",
    description: "Vergelijk de weekprijs en leverkosten in Oostende. Bekijk hoe Vernast na het pleisteren in een villa het bouwvocht opvolgde met metingen.",
    intro: "Pleisterwerk laten drogen in Oostende? **Geef per kamer aan welke wanden en plafonds net bepleisterd zijn.** Bekijk het prijsvoorbeeld voor 8400 en hoe we het bouwvocht in een villa aan de kust opvolgden.",
    kop: "Van vers pleisterwerk tot de schilderwerken in Oostende",
    alineas: [
      "Na de pleisterwerken in deze Oostendse villa zat er nog veel bouwvocht in de wanden. We plaatsten droogapparatuur en volgden met metingen op hoe het vochtgehalte veranderde.",
      "Wordt de woning tijdens de werken maar af en toe bezocht? Bespreek dan de afvoer van het condenswater, wie de opstelling kan controleren en wanneer de schilder toegang heeft om de ondergrond te beoordelen.",
    ],
    vraag: {
      q: "Wanneer laat ik het pleisterwerk controleren voor de schilder komt?",
      a: "Plan de controle vóór de schilder met de voorbereiding begint. Meld welke muren later zijn bijgewerkt of een dikkere laag kregen. De schilder kan dan ook die plekken beoordelen voor de gekozen afwerking.",
    },
    link: "/realisaties/pleisterwerk-drogen-oostende",
    label: "Bekijk de werffoto’s van de villa in Oostende",
  },
  leuven: {
    title: "Bouwdroger huren in Leuven | Weekprijs en levering",
    description: "Bouwdroger huren in Leuven voor een kamer of een hele verdieping? Vergelijk prijzen, bereken het volume en bereid de levering in het centrum voor.",
    intro: "Eén kamer renoveren of een hele verdieping met aparte kamers in Leuven drogen? **Geef de maten per kamer door.** Vergelijk de losse weekhuur met een berekend pakket voor de volledige verdieping.",
    kop: "Meerdere kamers drogen in de Leuvense binnenstad",
    alineas: [
      "Drie kamers van elk 16 m² met een plafond van 2,5 m hebben samen een volume van 120 m³. Kunnen de deuren dicht of zijn de kamers apart verhuurd? Vermeld welke kamers tegelijk toegankelijk zijn. Dat bepaalt mee hoe we de toestellen verdelen.",
      "Controleer voor een levering in het centrum waar de bestelwagen kan lossen. Als de ingang naar de kamers in een zijstraat ligt, geef die dan mee bij het werfadres.",
    ],
    vraag: {
      q: "Kan ik de huur van de droger laten aansluiten op de sleuteloverdracht?",
      a: "Geef bij de reservatie de eerste dag door waarop u alle betrokken kamers kunt openen. Spreek een levermoment af met Vernast en controleer ook wie toegang heeft voor de ophaling.",
    },
    link: "https://leuven.be/laden-en-lossen",
    label: "Bekijk bij Stad Leuven waar u kunt laden en lossen",
  },
  mechelen: {
    title: "Bouwdroger huren in Mechelen | Levering of afhaling",
    description: "Bouwdroger nodig in Mechelen? Vergelijk zelf afhalen met levering in de binnenstad. Bereid de plaatsing in een rijwoning met achterbouw voor.",
    intro: "Een Mechelse rijwoning met een nieuwe achterbouw drogen? **Meet de doorgang vanuit de woning naar de uitbreiding.** Bekijk wat één week huur kost bij afhaling en met vervoer naar 2800 Mechelen.",
    kop: "Een achterbouw bereiken via de woning of de zijstraat",
    alineas: [
      "Wordt alleen in de achterbouw gechapt? Geef de oppervlakte van dat deel door en vermeld of de opening naar de keuken al afgesloten is. Een open verbinding met de bestaande woning verandert het volume waarin de lucht circuleert.",
      "Ligt de voordeur in een autoluwe straat en heeft de achterbouw een eigen werfingang? Geef beide adressen door en bekijk welke toegang voor de bestelwagen bruikbaar is. Houd ook rekening met de doorgang na plaatsing van de nieuwe keuken.",
    ],
    vraag: {
      q: "Welke doorgangen moet ik meten voor een droger in de achterbouw?",
      a: "Meet de vrije breedte tussen de deurstijlen en de ruimte om de hoek te nemen. Vermeld treden en vaste obstakels op de route van de straat tot aan de achterbouw. Bezorg bij twijfel een foto.",
    },
    link: "https://www.mechelen.be/ondernemen/mobiliteit-en-ondernemen/vergunningen-autoluwe-en-autovrije-zone-en-verkeersstops-voor-ondernemers",
    label: "Bekijk de toegang voor leveringen in autoluwe zones bij Stad Mechelen",
  },
  aalst: {
    title: "Bouwdroger huren in Aalst | Weekprijs en werflevering",
    description: "Een winkel of woning verbouwen in Aalst? Bekijk de kost voor levering en ophaling, de prijs voor een week huur en de toegang tot de werf.",
    intro: "Een winkel verbouwen in Aalst terwijl het magazijn in gebruik blijft? **Geef aan welke ruimtes open blijven tijdens de werken.** Bereken de prijs voor uw droogpakket of vergelijk de huur van één los toestel.",
    kop: "Een winkelpand met twee ingangen in Aalst",
    alineas: [
      "Bij een winkel met een achterliggend magazijn kan het leveradres afwijken van de ingang voor klanten. Ligt uw werf in het autovrije gebied? Zoek de straat op bij de stad en spreek af bij welke deur de technicus u kan bereiken.",
      "Duid op een plattegrond aan waar nieuwe chape ligt en waar de voorraad blijft staan. Noteer de uren waarop deuren open moeten voor klanten of leveringen. Zo kunnen we de planning afstemmen op het gebruik van het pand.",
    ],
    vraag: {
      q: "Welke oppervlakte telt als de winkel in twee fasen wordt vernieuwd?",
      a: "Geef per fase het aantal vierkante meters, de datum van de werken en de scheiding tussen de zones door. Vermeld ook of beide delen tijdelijk tegelijk moeten drogen.",
    },
    link: "https://aalst.be/mobiliteit-parkeren-en-openbare-werken/mobiliteit/auto/autovrij-gebied-anpr-cameras",
    label: "Raadpleeg de informatie over het autovrije gebied bij Stad Aalst",
  },
  kortrijk: {
    title: "Bouwdroger huren in Kortrijk | Prijs en droogpakket",
    description: "Bekijk de huurprijs met vervoer naar Kortrijk. Bereken het volume van een atelier met hoge plafonds en bespreek welke droogopstelling past.",
    intro: "Een atelier, loods of woning in Kortrijk drogen? **Geef naast de oppervlakte ook de vrije hoogte door.** Bekijk de weekprijs voor een losse machine of laat de opstelling voor uw ruimte berekenen.",
    kop: "Hoeveel lucht zit er in een atelier met een hoog plafond?",
    alineas: [
      "Een atelier van 80 m² met een vlak plafond op 4 m heeft een volume van 320 m³. Met hetzelfde vloeroppervlak en een hoogte van 2,5 m is dat 200 m³. Bij een open mezzanine telt ook de lucht boven de werkruimte mee.",
      "Meld de hoogte van de poort, de plaats van de afvoer en hoe vaak er tijdens het drogen geleverd wordt. Is voor het lossen in Kortrijk ruimte op straat nodig? Bekijk vooraf de informatie van de stad.",
    ],
    vraag: {
      q: "Hoe geef ik een atelier met een schuin dak door?",
      a: "Noteer de lengte, de breedte, de hoogte aan de zijkant en de hoogte aan de nok. Een schets met een eventuele tussenverdieping helpt ons het luchtvolume te beoordelen.",
    },
    link: "https://www.kortrijk.be/gebruik-van-het-openbaar-domein",
    label: "Bekijk de informatie van Stad Kortrijk over gebruik van het openbaar domein",
  },
  "sint-niklaas": {
    title: "Bouwdroger huren in Sint-Niklaas | Weekprijs en vervoer",
    description: "Bouwdroger huren in Sint-Niklaas? Bekijk de kosten voor zeven dagen, plan de levering en geef per verdieping door waar de chape moet drogen.",
    intro: "Wordt de chape op het gelijkvloers en de verdieping op verschillende dagen gelegd? **Bereken per bouwlaag wat u wilt drogen.** Vergelijk hieronder de weekprijs en het vervoer naar Sint-Niklaas.",
    kop: "Levering plannen tussen de chapewerken en de vloerafwerking",
    alineas: [
      "Noteer per verdieping de plaatsingsdatum, het type chape en de dikte. Duid aan waar de vloerder begint. Zo kunnen we bespreken of één levermoment past of dat de toestellen op verschillende momenten nodig zijn.",
      "Verwacht u ook een vrachtwagen voor tegels of parket? Stem de leveringen op elkaar af. Bekijk bij Stad Sint-Niklaas hoe u tijdelijk ruimte voor de werf vrijhoudt als er voor de deur weinig plaats is.",
    ],
    vraag: {
      q: "Kan ik de droogplanning baseren op de eerste dag van de chapewerken?",
      a: "Voor een tweede verdieping die later is gegoten, moet u ook die latere datum meegeven. De opbouw en het startmoment voor de droging kunnen per verdieping verschillen. Controleer de voorschriften van de chapper.",
    },
    link: "https://www.sint-niklaas.be/onze-dienstverlening/mobiliteit/auto/parkeerverbod",
    label: "Bekijk het tijdelijk parkeerverbod bij Stad Sint-Niklaas",
  },
  turnhout: {
    title: "Bouwdroger huren in Turnhout | Prijs voor postcode 2300",
    description: "Bereken de huur van een bouwdroger in Turnhout. Vergelijk levering en afhaling, controleer uw werfpostcode en plan de toegang voor de technicus.",
    intro: "Een bouwdroger nodig in Turnhout? **Het prijsvoorbeeld geldt voor 2300 Turnhout.** Ligt uw werf in Oud-Turnhout, kies dan 2360 voor de transportberekening. Geef bij een verbouwing ook de bereikbare ingang door.",
    kop: "Een verbouwing in Turnhout met een tijdelijke werfingang",
    alineas: [
      "Staat er een container of stelling voor het pand? Geef door of de toestellen langs de voordeur kunnen of via de garage moeten komen. Vermeld op welke dag de doorgang vrij is en of dat bij de ophaling nog zo zal zijn.",
      "Wordt de vaste trap pas later geplaatst, bespreek dan vooraf hoe de verdieping bereikbaar is. Een foto van de toegang met de vrije breedte helpt ons de plaatsing in te schatten.",
    ],
    vraag: {
      q: "Welke postcode vul ik in als mijn factuuradres in Oud-Turnhout ligt?",
      a: "Voor levering op een werf in Turnhout gebruikt u 2300 als leverpostcode. Het factuuradres kan in 2360 Oud-Turnhout blijven staan. Controleer beide adressen bij de reservatie.",
    },
    link: "https://www.turnhout.be/aanvraag-vergunning-openbaar-domein",
    label: "Bekijk de aanvraag voor het gebruik van openbaar domein in Turnhout (pdf)",
  },
};
