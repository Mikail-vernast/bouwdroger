/**
 * GEGENEREERD BESTAND — niet met de hand aanpassen.
 *
 * Geschreven door `scripts/fetch-tarieven.mjs` vóór elke build, uit de
 * gepubliceerde tarieven in het Vernast-portaal. Wat hier staat is de
 * laatst bekende versie en dient als terugval wanneer Vernast tijdens een
 * build niet bereikbaar is.
 *
 * Prijs aanpassen doe je in het portaal, tab Pakketten, en dan publiceren.
 */
export const TARIEVEN = {
  "cover": [
    {
      "k": "basis",
      "inc": [
        "Wettelijke aansprakelijkheid",
        "Technische storing gedekt",
        "Normale gebruiksslijtage"
      ],
      "off": [
        "Eigen risico € 1.000 bij schade",
        "Diefstal niet gedekt",
        "Geen vervangtoestel"
      ],
      "sub": "Zit standaard bij elke huur. U draagt zelf het eigen risico.",
      "name": "Standaard",
      "badge": "",
      "price": 0
    },
    {
      "k": "comfort",
      "inc": [
        "Eigen risico verlaagd tot € 250",
        "Diefstal gedekt",
        "Vervangtoestel binnen 24 u"
      ],
      "off": [
        "Bij schade betaalt u de eerste € 250"
      ],
      "sub": "Verlaagt uw eigen risico van € 1.000 naar € 250 en dekt diefstal.",
      "name": "Eigen risico € 250",
      "badge": "Meest gekozen",
      "price": 29
    },
    {
      "k": "zorgeloos",
      "inc": [
        "Géén eigen risico bij schade",
        "Diefstal volledig gedekt",
        "Defect toestel direct vervangen",
        "Vervangtoestel binnen 12 u",
        "Voorrang bij planning en verlenging"
      ],
      "off": [],
      "sub": "Volledig zonder eigen risico, bij schade, defect én diefstal.",
      "name": "Geen eigen risico",
      "badge": "",
      "price": 59
    }
  ],
  "fixed": [],
  "extras": [
    {
      "k": "rapport",
      "sub": "Verslag nodig voor uw verzekeraar, huisbaas of bouwdossier? Wij werken de standaard voor- en nameting uit tot een ondertekend rapport met alle meetwaarden.",
      "name": "Officieel vochtrapport",
      "unit": "eenmalig",
      "price": 49,
      "perWeek": false
    },
    {
      "k": "stroom",
      "sub": "Nog geen elektriciteitskast op de werf? Wij verhuren een werfstroomverdeler mee, zodat alle toestellen meteen veilig kunnen draaien.",
      "name": "Werfstroomkast (paddestoel)",
      "unit": "per week",
      "price": 25,
      "perWeek": true
    }
  ],
  "devices": {
    "small": {
      "w2": 80,
      "air": 0,
      "cap": 50,
      "img": "/verhuur/ttk-170.png",
      "sub": "Automatische werking · laag geluidsniveau · waterreservoir",
      "name": "Boost, 50 l / 24 u"
    },
    "axiaal": {
      "w2": 44,
      "air": 5300,
      "cap": 0,
      "img": "/verhuur/ttv-4500.png",
      "sub": "Spatwaterdicht (IP55) · 3 standen · 0,25 kW",
      "name": "Highflow, 5 300 m³/u"
    },
    "kachel": {
      "w2": 35,
      "air": 0,
      "cap": 0,
      "img": "/verhuur/teddh-30.png",
      "sub": "Ingebouwde thermostaat · gelijkmatige verdeling",
      "name": "Elektrische kachel, 3,30 kW"
    },
    "medium": {
      "w2": 105,
      "air": 0,
      "cap": 80,
      "img": "/verhuur/ttk-350.png",
      "sub": "Krachtig bij overgang naar hogere vochtbelasting",
      "name": "Performance, 80 l / 24 u"
    }
  },
  "pricing": {
    "deposit": 50,
    "ladder_fee": 39,
    "max_floors": 5,
    "fixed_weeks": 2,
    "online_discount": 0.05,
    "drying_days_water": 10,
    "max_extra_devices": 6,
    "pump_price_per_day": 2,
    "weeks_multiplier_1": 0.62,
    "weeks_multiplier_2": 1,
    "weeks_multiplier_3": 1.35,
    "weeks_multiplier_4": 1.62
  },
  "version": 94,
  "products": {
    "ttk170": {
      "day": 9.0,
      "img": [
        "/vernast/eco-boost.webp",
        "/vernast/lineup-dryers.webp"
      ],
      "sum": "Compacte, verrijdbare condensontvochtiger. De juiste keuze voor één kamer, een appartement of een kleinere renovatie.",
      "name": "Ontvochtiger TTK 170 S",
      "type": "Condensontvochtiger",
      "badge": "Kleine ruimtes",
      "short": "Boost",
      "stock": 14
    },
    "ttk350": {
      "day": 12.0,
      "img": [
        "/vernast/eco-performance.webp",
        "/vernast/lineup-dryers.webp"
      ],
      "sum": "Ons meest gehuurde toestel en de standaard voor nieuwbouw. Droogt chape en pleisterwerk betrouwbaar binnen enkele dagen.",
      "name": "Ontvochtiger TTK 350 S",
      "type": "Condensontvochtiger",
      "badge": "Meest gehuurd",
      "short": "Performance",
      "stock": 9
    },
    "ttk650": {
      "day": 16.0,
      "img": [
        "/vernast/eco-ultimate.webp",
        "/vernast/lineup-dryers.webp"
      ],
      "sum": "Het zwaarste toestel in het gamma. Voor grote werven, kelders en waterschade waar elke dag telt.",
      "name": "Ontvochtiger TTK 650 S",
      "type": "Condensontvochtiger",
      "badge": "Grote volumes",
      "short": "Ultimate",
      "stock": 4
    },
    "teddh20": {
      "day": 9.0,
      "img": [
        "/vernast/kachel-20.webp"
      ],
      "sum": "Elektrische bouwkachel van 20 kW met thermostaat. Brengt kleinere koude ruimtes op temperatuur zodat de droging blijft doorlopen.",
      "name": "Elektrische kachel TEddH 20 T",
      "type": "Elektrische bouwkachel",
      "badge": "Kleinere ruimtes",
      "short": "Heatboost 20",
      "stock": 1
    },
    "teddh30": {
      "day": 12.0,
      "img": [
        "/vernast/kachel-30.webp"
      ],
      "sum": "Elektrische bouwkachel van 30 kW met ingebouwde thermostaat. Brengt koude ruimtes op temperatuur zodat droging effectief wordt.",
      "name": "Elektrische kachel TEddH 30 T",
      "type": "Elektrische bouwkachel",
      "badge": "Voor koude ruimtes",
      "short": "Heatpower 30",
      "stock": 2
    },
    "ttv4500": {
      "day": 4.0,
      "img": [
        "/vernast/vent-axiaal.webp"
      ],
      "sum": "Krachtige bouwventilator met 4 500 m³/u luchtverzet. Zorgt dat de droge lucht ook effectief langs muren en vloeren strijkt.",
      "name": "Ventilator TTV 4500",
      "type": "Bouwventilator · luchtcirculatie",
      "badge": "Versnelt elke droging",
      "short": "Highflow",
      "stock": 14
    },
    "revolution": {
      "day": 25.0,
      "img": [
        "/vernast/eco-revolution.webp"
      ],
      "sum": "Droogt gericht via slangen: onder vloeren, in wanden en op moeilijk bereikbare plekken. Werkt ook bij lage temperaturen.",
      "name": "Adsorptiedroger Revolution",
      "type": "Adsorptiedroger · gericht drogen",
      "badge": "Plaatselijk drogen",
      "short": "Revolution",
      "stock": 1
    },
    "radiaal2250": {
      "day": 5.0,
      "img": [
        "/vernast/vent-radiaal.webp",
        "/products/dim-radiaal-ventilator.webp"
      ],
      "sum": "Blaast de lucht gericht over vloeren en chape, ook onder kasten en in hoeken. De vaste partner van een ontvochtiger bij vloerdroging.",
      "name": "Radiaalventilator 2 250 m³/u",
      "type": "Bouwventilator · gericht drogen",
      "badge": "Gericht drogen",
      "short": "Turboflow",
      "stock": 8
    }
  },
  "published_at": "2026-11-12T11:02:17.013599+00:00"
} as const;
