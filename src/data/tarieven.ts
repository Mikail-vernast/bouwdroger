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
  "calc": [],
  "cover": [
    {
      "badge": "",
      "inc": [
        "Wettelijke aansprakelijkheid",
        "Technische storing gedekt",
        "Normale gebruiksslijtage"
      ],
      "k": "basis",
      "name": "Standaard",
      "off": [
        "Eigen risico € 1.000 bij schade",
        "Diefstal niet gedekt",
        "Geen vervangtoestel"
      ],
      "price": 0,
      "sub": "Zit standaard bij elke huur. U draagt zelf het eigen risico."
    },
    {
      "badge": "Meest gekozen",
      "inc": [
        "Eigen risico verlaagd tot € 250",
        "Diefstal gedekt",
        "Vervangtoestel binnen 24 u"
      ],
      "k": "comfort",
      "name": "Eigen risico € 250",
      "off": [
        "Bij schade betaalt u de eerste € 250"
      ],
      "price": 29,
      "sub": "Verlaagt uw eigen risico van € 1.000 naar € 250 en dekt diefstal."
    },
    {
      "badge": "",
      "inc": [
        "Géén eigen risico bij schade",
        "Diefstal volledig gedekt",
        "Defect toestel direct vervangen",
        "Vervangtoestel binnen 12 u",
        "Voorrang bij planning en verlenging"
      ],
      "k": "zorgeloos",
      "name": "Geen eigen risico",
      "off": [],
      "price": 59,
      "sub": "Volledig zonder eigen risico, bij schade, defect én diefstal."
    }
  ],
  "devices": {
    "axiaal": {
      "air": 5300,
      "cap": 0,
      "img": "/verhuur/ttv-4500.png",
      "name": "Highflow, 5 300 m³/u",
      "sub": "Spatwaterdicht (IP55) · 3 standen · 0,25 kW",
      "w2": 44
    },
    "kachel": {
      "air": 0,
      "cap": 0,
      "img": "/verhuur/teddh-30.png",
      "name": "Elektrische kachel, 3,30 kW",
      "sub": "Ingebouwde thermostaat · gelijkmatige verdeling",
      "w2": 35
    },
    "medium": {
      "air": 0,
      "cap": 80,
      "img": "/verhuur/ttk-350.png",
      "name": "Performance, 80 l / 24 u",
      "sub": "Krachtig bij overgang naar hogere vochtbelasting",
      "w2": 105
    },
    "small": {
      "air": 0,
      "cap": 50,
      "img": "/verhuur/ttk-170.png",
      "name": "Boost, 50 l / 24 u",
      "sub": "Automatische werking · laag geluidsniveau · waterreservoir",
      "w2": 80
    }
  },
  "extras": [
    {
      "k": "rapport",
      "name": "Officieel vochtrapport",
      "perWeek": false,
      "price": 49,
      "sub": "Verslag nodig voor uw verzekeraar, huisbaas of bouwdossier? Wij werken de standaard voor- en nameting uit tot een ondertekend rapport met alle meetwaarden.",
      "unit": "eenmalig"
    },
    {
      "k": "stroom",
      "name": "Werfstroomkast (paddestoel)",
      "perWeek": true,
      "price": 25,
      "sub": "Nog geen elektriciteitskast op de werf? Wij verhuren een werfstroomverdeler mee, zodat alle toestellen meteen veilig kunnen draaien.",
      "unit": "per week"
    }
  ],
  "fixed": [
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-40-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786349096604-chape-drogen-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786349096604-chape-drogen-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786349416392-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786349416702-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786349417220-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351014989-chape-verwarming-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 12.35,
      "pricePerTwoWeeks": 172.9,
      "rentalWeeks": 4,
      "shortTitle": "Chape 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": 5,
      "title": "Ruimte tot 40 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-40-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351044154-chape-drogen-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351044154-chape-drogen-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351048262-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351048502-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351048711-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351014989-chape-verwarming-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 12.35,
      "pricePerTwoWeeks": 172.9,
      "rentalWeeks": 5,
      "shortTitle": "Chape 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": 6,
      "title": "Ruimte tot 40 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-40-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351088871-chape-drogen-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351088871-chape-drogen-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351091629-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351091878-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351092114-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786109558905-pleisterdrogen-11.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 12.35,
      "pricePerTwoWeeks": 172.9,
      "rentalWeeks": 6,
      "shortTitle": "Chape 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": 7,
      "title": "Ruimte tot 40 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-40-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352908234-pleisterdrogen-1-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352908234-pleisterdrogen-1-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352913901-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352914255-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352914563-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352944428-pleisterdrogen-10-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 12.35,
      "pricePerTwoWeeks": 172.9,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": 1,
      "title": "Ruimte tot 40 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-40-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352967454-pleisterdrogen-1-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352967454-pleisterdrogen-1-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352970072-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352970303-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352970524-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352982398-pleisterdrogen-10-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 20.9,
      "pricePerTwoWeeks": 292.6,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": 2,
      "title": "Ruimte tot 40 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-40-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353005039-pleisterdrogen-1-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353005039-pleisterdrogen-1-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353006992-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353007252-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353007492-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353014185-pleisterdrogen-10-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 23.75,
      "pricePerTwoWeeks": 332.5,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": 3,
      "title": "Ruimte tot 40 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-40",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354333465-chape-pleister-drogen-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354333465-chape-pleister-drogen-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354337010-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354337286-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354337501-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354357804-tekengebied-1-kopie-27.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 23.75,
      "pricePerTwoWeeks": 332.5,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": null,
      "title": "Ruimte tot 40 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-40",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355030724-chape-drogen-1-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355030724-chape-drogen-1-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355032899-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355033103-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355033304-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355042446-pakketen-extra-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 9,
      "pricePerTwoWeeks": 126,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 40 m²",
      "sizeLabel": "Ruimte tot 40 m²",
      "sqm": 40,
      "thicknessCm": null,
      "title": "Ruimte tot 40 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-60-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351142535-chape-drogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351142535-chape-drogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351147398-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351147836-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351148059-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351253019-chape-verwarming-2.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 20.9,
      "pricePerTwoWeeks": 292.6,
      "rentalWeeks": 4,
      "shortTitle": "Chape 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": 5,
      "title": "Gebouw tot 60 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-60-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351179693-chape-drogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351179693-chape-drogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351182183-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351182400-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351182601-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351219966-chape-verwarming-2.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 20.9,
      "pricePerTwoWeeks": 292.6,
      "rentalWeeks": 5,
      "shortTitle": "Chape 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": 6,
      "title": "Gebouw tot 60 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-60-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351272515-chape-drogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351272515-chape-drogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351276016-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351276260-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351276461-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351289163-chape-verwarming-2.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 20.9,
      "pricePerTwoWeeks": 292.6,
      "rentalWeeks": 6,
      "shortTitle": "Chape 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": 7,
      "title": "Gebouw tot 60 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-60-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353051008-pleisterdrogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353051008-pleisterdrogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353053041-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353053288-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353053505-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353060371-pleisterdrogen-11-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 20.9,
      "pricePerTwoWeeks": 292.6,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": 1,
      "title": "Gebouw tot 60 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-60-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353094804-pleisterdrogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353094804-pleisterdrogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353097794-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353098009-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353098209-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353107373-pleisterdrogen-11-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 26.35,
      "pricePerTwoWeeks": 368.9,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": 2,
      "title": "Gebouw tot 60 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-60-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353179807-pleisterdrogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353179807-pleisterdrogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353181805-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353182076-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353182316-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353189154-pleisterdrogen-11-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 34,
      "pricePerTwoWeeks": 476,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": 3,
      "title": "Gebouw tot 60 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 1,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-60",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354567453-chape-pleister-drogen-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354567453-chape-pleister-drogen-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354398584-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354398792-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354399082-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354604682-tekengebied-1-kopie-28.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 34,
      "pricePerTwoWeeks": 476,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": null,
      "title": "Gebouw tot 60 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-60",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355090327-pakketen-extra-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355090327-pakketen-extra-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355092388-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355092622-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355092837-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355100213-pakketen-extra-13.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 12.1,
      "pricePerTwoWeeks": 169.4,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 60 m²",
      "sizeLabel": "Gebouw tot 60 m²",
      "sqm": 60,
      "thicknessCm": null,
      "title": "Gebouw tot 60 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-100-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351368982-chape-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351368982-chape-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351372451-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351372651-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351373138-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351399722-chape-verwarming-3.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 22.1,
      "pricePerTwoWeeks": 309.4,
      "rentalWeeks": 4,
      "shortTitle": "Chape 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": 5,
      "title": "Gebouw tot 100 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-100-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351424325-chape-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351424325-chape-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351427181-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351427398-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351427597-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351440746-chape-verwarming-3.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 22.1,
      "pricePerTwoWeeks": 309.4,
      "rentalWeeks": 5,
      "shortTitle": "Chape 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": 6,
      "title": "Gebouw tot 100 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-100-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351489823-chape-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351489823-chape-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351495030-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351495222-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351495464-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351509166-chape-verwarming-3.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 22.1,
      "pricePerTwoWeeks": 309.4,
      "rentalWeeks": 6,
      "shortTitle": "Chape 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": 7,
      "title": "Gebouw tot 100 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-100-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353235234-pleisterdrogen-3-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353235234-pleisterdrogen-3-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353238377-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353238697-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353239041-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353276234-pleisterdrogen-12-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 22.1,
      "pricePerTwoWeeks": 309.4,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": 1,
      "title": "Gebouw tot 100 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 4,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-100-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353312843-pleisterdrogen-3-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353312843-pleisterdrogen-3-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353315553-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353316366-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353316601-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353324565-pleisterdrogen-12-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 33,
      "pricePerTwoWeeks": 462,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": 2,
      "title": "Gebouw tot 100 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-100-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353345111-pleisterdrogen-3-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353345111-pleisterdrogen-3-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353347049-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353347286-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353347506-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353353444-pleisterdrogen-12-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 44.25,
      "pricePerTwoWeeks": 619.5,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": 3,
      "title": "Gebouw tot 100 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 1,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-100",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354641528-chape-pleister-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354641528-chape-pleister-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354643619-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354643820-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354644281-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354650085-tekengebied-1-kopie-29-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 44.25,
      "pricePerTwoWeeks": 619.5,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": null,
      "title": "Gebouw tot 100 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-100",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355170690-pleisterdrogen-3-2.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355170690-pleisterdrogen-3-2.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355174268-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355174614-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355174932-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355184494-pakketen-extra-4.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 12.2,
      "pricePerTwoWeeks": 170.8,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 100 m²",
      "sizeLabel": "Gebouw tot 100 m²",
      "sqm": 100,
      "thicknessCm": null,
      "title": "Gebouw tot 100 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-140-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351567990-chape-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351567990-chape-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351570344-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351570519-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351571222-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351580582-chape-verwarming-3.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 30.4,
      "pricePerTwoWeeks": 425.6,
      "rentalWeeks": 4,
      "shortTitle": "Chape 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": 5,
      "title": "Gebouw tot 140 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-140-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351615382-chape-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351615382-chape-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351618150-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351618359-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351618580-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351627142-chape-verwarming-3.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 30.4,
      "pricePerTwoWeeks": 425.6,
      "rentalWeeks": 5,
      "shortTitle": "Chape 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": 6,
      "title": "Gebouw tot 140 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-140-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351660411-chape-drogen-3.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351660411-chape-drogen-3.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351664801-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351665018-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351665411-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351672771-chape-verwarming-3.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 30.4,
      "pricePerTwoWeeks": 425.6,
      "rentalWeeks": 6,
      "shortTitle": "Chape 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": 7,
      "title": "Gebouw tot 140 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-140-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353392122-pleisterdrogen-3-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353392122-pleisterdrogen-3-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353398772-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353399002-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353399299-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353405924-pleisterdrogen-12-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 30.4,
      "pricePerTwoWeeks": 425.6,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": 1,
      "title": "Gebouw tot 140 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 4,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-140-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353501501-pleisterdrogen-4.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353501501-pleisterdrogen-4.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353505627-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353505878-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353506117-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353459299-pleisterdrogen-13-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 42,
      "pricePerTwoWeeks": 588,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": 2,
      "title": "Gebouw tot 140 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 5,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-140-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353532303-pleisterdrogen-13-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353532303-pleisterdrogen-13-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353534986-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353535196-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353535424-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353547003-pleisterdrogen-4.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 53.9,
      "pricePerTwoWeeks": 754.6,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": 3,
      "title": "Gebouw tot 140 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 5,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-140",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354676242-chape-pleister-drogen-4.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354676242-chape-pleister-drogen-4.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354678284-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354678503-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354678689-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354697763-tekengebied-1-kopie-30.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 53.9,
      "pricePerTwoWeeks": 754.6,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": null,
      "title": "Gebouw tot 140 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-140",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355222460-pleisterdrogen-4-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355222460-pleisterdrogen-4-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355224649-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355224848-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355225651-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355245748-tekengebied-1-kopie-30-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 17.25,
      "pricePerTwoWeeks": 241.5,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 140 m²",
      "sizeLabel": "Gebouw tot 140 m²",
      "sqm": 140,
      "thicknessCm": null,
      "title": "Gebouw tot 140 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-180-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351789293-chape-drogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351789293-chape-drogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351794090-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351794291-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351794505-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351810309-chape-verwarming-5.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 35.25,
      "pricePerTwoWeeks": 493.5,
      "rentalWeeks": 4,
      "shortTitle": "Chape 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": 5,
      "title": "Gebouw tot 180 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-180-6",
      "image": "/products/chape-drogen-5.jpg",
      "images": [
        "/products/chape-drogen-5.jpg"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351843192-chape-verwarming-5.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 35.25,
      "pricePerTwoWeeks": 493.5,
      "rentalWeeks": 5,
      "shortTitle": "Chape 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": 6,
      "title": "Gebouw tot 180 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-180-7",
      "image": "/products/chape-drogen-5.jpg",
      "images": [
        "/products/chape-drogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351862667-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351862913-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351863245-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786351874460-chape-verwarming-5.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 35.25,
      "pricePerTwoWeeks": 493.5,
      "rentalWeeks": 6,
      "shortTitle": "Chape 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": 7,
      "title": "Gebouw tot 180 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-180-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353658589-pleisterdrogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353658589-pleisterdrogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353663966-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353664187-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353664534-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353682399-pleisterdrogen-14-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 35.25,
      "pricePerTwoWeeks": 493.5,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": 1,
      "title": "Gebouw tot 180 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 5,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-180-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353705984-pleisterdrogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353705984-pleisterdrogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353708010-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353708222-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353708499-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353714723-pleisterdrogen-14-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 45.5,
      "pricePerTwoWeeks": 637,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": 2,
      "title": "Gebouw tot 180 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 5,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-180-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353743434-pleisterdrogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353743434-pleisterdrogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353745820-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353746040-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353746299-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353756448-pleisterdrogen-14-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 65.8,
      "pricePerTwoWeeks": 921.2,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": 3,
      "title": "Gebouw tot 180 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 5,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-180",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354804299-chape-pleister-drogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354804299-chape-pleister-drogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354747181-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354747443-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354747676-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354771615-tekengebied-1-kopie-31.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 65.8,
      "pricePerTwoWeeks": 921.2,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": null,
      "title": "Gebouw tot 180 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-180",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355310888-pleisterdrogen-6.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355310888-pleisterdrogen-6.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355312720-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355312928-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355313107-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355274521-tekengebied-1-kopie-32-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 31.1,
      "pricePerTwoWeeks": 435.4,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 180 m²",
      "sizeLabel": "Gebouw tot 180 m²",
      "sqm": 180,
      "thicknessCm": null,
      "title": "Gebouw tot 180 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-220-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352068347-chape-drogen-7.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352068347-chape-drogen-7.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352071568-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352071786-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352072342-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352106971-chape-verwarming-7.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 38.25,
      "pricePerTwoWeeks": 535.5,
      "rentalWeeks": 4,
      "shortTitle": "Chape 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": 5,
      "title": "Gebouw tot 220 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-220-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352144004-chape-drogen-7.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352144004-chape-drogen-7.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352146233-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352146450-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352146726-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352157288-chape-verwarming-7.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 38.25,
      "pricePerTwoWeeks": 535.5,
      "rentalWeeks": 5,
      "shortTitle": "Chape 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": 6,
      "title": "Gebouw tot 220 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-220-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352187647-chape-drogen-7.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352187647-chape-drogen-7.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352190116-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352190376-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352190618-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352198832-chape-verwarming-7.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 38.25,
      "pricePerTwoWeeks": 535.5,
      "rentalWeeks": 6,
      "shortTitle": "Chape 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": 7,
      "title": "Gebouw tot 220 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 1,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-220-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353794433-pleisterdrogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353794433-pleisterdrogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353797111-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353797525-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353798004-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353804080-pleisterdrogen-14-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 38.25,
      "pricePerTwoWeeks": 535.5,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": 1,
      "title": "Gebouw tot 220 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 4,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-220-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353826172-pleisterdrogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353826172-pleisterdrogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353829117-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353829398-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353829600-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353837410-pleisterdrogen-14-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 54.6,
      "pricePerTwoWeeks": 764.4,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": 2,
      "title": "Gebouw tot 220 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 5,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 4,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-220-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353860399-pleisterdrogen-5.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353860399-pleisterdrogen-5.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353864462-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353865030-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353865289-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353871996-pleisterdrogen-14-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 73.5,
      "pricePerTwoWeeks": 1029,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": 3,
      "title": "Gebouw tot 220 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 4,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 5,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-220",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354835670-chape-pleister-drogen-6.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354835670-chape-pleister-drogen-6.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354838600-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354838832-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354839364-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354858863-tekengebied-1-kopie-32.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 75.6,
      "pricePerTwoWeeks": 1058.4,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": null,
      "title": "Gebouw tot 220 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-220",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355339051-pleisterdrogen-6.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355339051-pleisterdrogen-6.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355340831-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355341055-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355341300-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355353537-tekengebied-1-kopie-32-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 31.1,
      "pricePerTwoWeeks": 435.4,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 220 m²",
      "sizeLabel": "Gebouw tot 220 m²",
      "sqm": 220,
      "thicknessCm": null,
      "title": "Gebouw tot 220 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-260-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352308280-chape-drogen-8.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352308280-chape-drogen-8.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352223293-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352223652-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352223918-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352346040-chape-verwarming-9.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 43.4,
      "pricePerTwoWeeks": 607.6,
      "rentalWeeks": 4,
      "shortTitle": "Chape 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": 5,
      "title": "Gebouw tot 260 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-260-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352374608-chape-drogen-8.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352374608-chape-drogen-8.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352376842-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352377388-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352377645-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352385636-chape-verwarming-9.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 43.4,
      "pricePerTwoWeeks": 607.6,
      "rentalWeeks": 5,
      "shortTitle": "Chape 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": 6,
      "title": "Gebouw tot 260 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-260-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352406673-chape-drogen-8.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352406673-chape-drogen-8.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352408551-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352408796-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352409003-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352418141-chape-verwarming-9.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 43.4,
      "pricePerTwoWeeks": 607.6,
      "rentalWeeks": 6,
      "shortTitle": "Chape 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": 7,
      "title": "Gebouw tot 260 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-260-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354006705-pleisterdrogen-7.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354006705-pleisterdrogen-7.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353972185-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353972649-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353972842-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786353981211-pleisterdrogen-16-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 40.6,
      "pricePerTwoWeeks": 568.4,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": 1,
      "title": "Gebouw tot 260 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 4,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-260-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354044628-pleisterdrogen-7.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354044628-pleisterdrogen-7.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354046940-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354047317-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354047528-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354056370-pleisterdrogen-16-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 58.8,
      "pricePerTwoWeeks": 823.2,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": 2,
      "title": "Gebouw tot 260 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 9,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-260-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354093658-pleisterdrogen-8.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354093658-pleisterdrogen-8.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354096287-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354096757-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354097269-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354123709-pleisterdrogen-17-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 86.8,
      "pricePerTwoWeeks": 1215.2,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": 3,
      "title": "Gebouw tot 260 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 9,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-260",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354906015-chape-pleister-drogen-8.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354906015-chape-pleister-drogen-8.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354908625-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354908837-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354909046-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354918536-tekengebied-1-kopie-34.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 92.4,
      "pricePerTwoWeeks": 1293.6,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": null,
      "title": "Gebouw tot 260 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 2,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-260",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355395462-pleisterdrogen-8-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355395462-pleisterdrogen-8-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355398592-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355398779-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355398977-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355407225-tekengebied-1-kopie-34-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 37.4,
      "pricePerTwoWeeks": 523.6,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 260 m²",
      "sizeLabel": "Gebouw tot 260 m²",
      "sqm": 260,
      "thicknessCm": null,
      "title": "Gebouw tot 260 m², Waterschade drogen",
      "workType": "waterschade"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 5,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-300-5",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352503766-chape-drogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352503766-chape-drogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352473569-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352473806-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352474995-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352525815-chape-verwarming-9-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 49.7,
      "pricePerTwoWeeks": 695.8,
      "rentalWeeks": 4,
      "shortTitle": "Chape 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": 5,
      "title": "Gebouw tot 300 m², chape 5 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 5,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-300-6",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352550564-chape-drogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352550564-chape-drogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352553336-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352553522-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352553712-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352560240-chape-verwarming-9-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 49.7,
      "pricePerTwoWeeks": 695.8,
      "rentalWeeks": 5,
      "shortTitle": "Chape 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": 6,
      "title": "Gebouw tot 300 m², chape 6 cm",
      "workType": "chape"
    },
    {
      "category": "Chape drogen",
      "description": "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 5,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 2,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "chape-300-7",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352585050-chape-drogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352585050-chape-drogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352587079-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352587336-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352587714-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786352604360-chape-verwarming-9-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 49.7,
      "pricePerTwoWeeks": 695.8,
      "rentalWeeks": 6,
      "shortTitle": "Chape 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": 7,
      "title": "Gebouw tot 300 m², chape 7 cm",
      "workType": "chape"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 5,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-300-1",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354194580-pleisterdrogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354194580-pleisterdrogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354196783-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354196976-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354197182-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354203275-pleisterdrogen-18-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 48.3,
      "pricePerTwoWeeks": 676.2,
      "rentalWeeks": 3,
      "shortTitle": "Pleisterwerk 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": 1,
      "title": "Gebouw tot 300 m², pleisterdikte 1 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 4,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 5,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-300-2",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354230558-pleisterdrogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354230558-pleisterdrogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354233348-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354233559-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354233777-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354239801-pleisterdrogen-18-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 72.1,
      "pricePerTwoWeeks": 1009.4,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": 2,
      "title": "Gebouw tot 300 m², pleisterdikte 2 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk drogen",
      "description": "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
      "equipment": [
        {
          "count": 2,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 9,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "pleister-300-3",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354261881-pleisterdrogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354261881-pleisterdrogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354266147-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354266442-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354266674-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354275967-pleisterdrogen-18-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 99.4,
      "pricePerTwoWeeks": 1391.6,
      "rentalWeeks": 9,
      "shortTitle": "Pleisterwerk 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": 3,
      "title": "Gebouw tot 300 m², pleisterdikte 3 cm",
      "workType": "pleister"
    },
    {
      "category": "Pleisterwerk + chape drogen",
      "description": "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
      "equipment": [
        {
          "count": 1,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 10,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "beide-300",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354939677-chape-pleister-drogen-9.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354939677-chape-pleister-drogen-9.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354941639-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354941892-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354942146-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786354961536-tekengebied-1-kopie-35.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 104.3,
      "pricePerTwoWeeks": 1460.2,
      "rentalWeeks": 6,
      "shortTitle": "Pleisterwerk + chape 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": null,
      "title": "Gebouw tot 300 m², Pleisterwerk + chape drogen",
      "workType": "beide"
    },
    {
      "category": "Waterschade drogen",
      "description": "Absorptiedroging na waterschade, met voorrang op de planning.",
      "equipment": [
        {
          "count": 3,
          "name": "Boost",
          "specs": {
            "Bereik": "tot 250 m³",
            "Capaciteit": "50L/dag",
            "Model": "TTK-170"
          },
          "type": "bouwdroger"
        },
        {
          "count": 5,
          "name": "Highflow",
          "specs": {
            "Luchtdebiet": "5.300 m³/uur",
            "Model": "TTV-4500",
            "Standen": "3"
          },
          "type": "ventilator"
        },
        {
          "count": 3,
          "name": "Performance",
          "specs": {
            "Bereik": "tot 400 m³",
            "Capaciteit": "80L/dag",
            "Model": "TTK-350"
          },
          "type": "bouwdroger"
        },
        {
          "count": 3,
          "name": "Elektrische kachel",
          "optional": true,
          "specs": {
            "Bereik": "tot 40m²",
            "Thermostaat": "ingebouwd",
            "Vermogen": "3,30 kW"
          },
          "type": "kachel"
        }
      ],
      "id": "waterschade-300",
      "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355454333-pleisterdrogen-9-1.jpg",
      "images": [
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355454333-pleisterdrogen-9-1.jpg",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355459761-lineup-dryers.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355460058-teddh-30.png",
        "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355460484-ttv-4500.png"
      ],
      "imgRules": [
        {
          "device": "kachel",
          "image": "https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355437883-tekengebied-1-kopie-35-1.jpg",
          "min": 1
        }
      ],
      "includes": [
        "Levering en installatie binnen 24 uur",
        "Plaatsing op de juiste posities door onze techniekers",
        "Voor- en nameting van de restvochtigheid",
        "Ophaling na afloop van de huurperiode"
      ],
      "pricePerDay": 35.2,
      "pricePerTwoWeeks": 492.8,
      "rentalWeeks": 4,
      "shortTitle": "Waterschade 300 m²",
      "sizeLabel": "Gebouw tot 300 m²",
      "sqm": 300,
      "thicknessCm": null,
      "title": "Gebouw tot 300 m², Waterschade drogen",
      "workType": "waterschade"
    }
  ],
  "pricing": {
    "deposit": 50,
    "drying_days_water": 10,
    "fixed_weeks": 2,
    "ladder_fee": 39,
    "max_extra_devices": 6,
    "max_floors": 5,
    "online_discount": 0.05,
    "pump_price_per_day": 2,
    "weeks_multiplier_1": 0.62,
    "weeks_multiplier_2": 1,
    "weeks_multiplier_3": 1.35,
    "weeks_multiplier_4": 1.62,
    "weeks_multiplier_5": 1.85,
    "weeks_multiplier_6": 2.05,
    "weeks_multiplier_7": 2.22,
    "weeks_multiplier_8": 2.37,
    "weeks_multiplier_9": 2.5
  },
  "products": {
    "radiaal2250": {
      "badge": "Gericht drogen",
      "day": 5,
      "img": [
        "/vernast/vent-radiaal.webp",
        "/products/dim-radiaal-ventilator.webp"
      ],
      "name": "Radiaalventilator 2 250 m³/u",
      "short": "Turboflow",
      "stock": 8,
      "sum": "Blaast de lucht gericht over vloeren en chape, ook onder kasten en in hoeken. De vaste partner van een ontvochtiger bij vloerdroging.",
      "type": "Bouwventilator · gericht drogen"
    },
    "revolution": {
      "badge": "Plaatselijk drogen",
      "day": 25,
      "img": [
        "/vernast/eco-revolution.webp"
      ],
      "name": "Adsorptiedroger Revolution",
      "short": "Revolution",
      "stock": 1,
      "sum": "Droogt gericht via slangen: onder vloeren, in wanden en op moeilijk bereikbare plekken. Werkt ook bij lage temperaturen.",
      "type": "Adsorptiedroger · gericht drogen"
    },
    "teddh20": {
      "badge": "Kleinere ruimtes",
      "day": 9,
      "img": [
        "/vernast/kachel-20.webp"
      ],
      "name": "Elektrische kachel TEH 20 T",
      "short": "Heatboost 20",
      "stock": 1,
      "sum": "Elektrische bouwkachel van 20 kW met thermostaat. Brengt kleinere koude ruimtes op temperatuur zodat de droging blijft doorlopen.",
      "type": "Elektrische bouwkachel"
    },
    "teddh30": {
      "badge": "Voor koude ruimtes",
      "day": 12,
      "img": [
        "/vernast/kachel-30.webp"
      ],
      "name": "Elektrische kachel TEH 30 T",
      "short": "Heatpower 30",
      "stock": 2,
      "sum": "Elektrische bouwkachel van 30 kW met ingebouwde thermostaat. Brengt koude ruimtes op temperatuur zodat droging effectief wordt.",
      "type": "Elektrische bouwkachel"
    },
    "ttk170": {
      "badge": "Kleine ruimtes",
      "day": 9,
      "img": [
        "/vernast/eco-boost.webp",
        "/vernast/lineup-dryers.webp"
      ],
      "name": "Ontvochtiger TTK 170 S",
      "short": "Boost",
      "stock": 16,
      "sum": "Compacte, verrijdbare condensontvochtiger. De juiste keuze voor één kamer, een appartement of een kleinere renovatie.",
      "type": "Condensontvochtiger"
    },
    "ttk350": {
      "badge": "Meest gehuurd",
      "day": 12,
      "img": [
        "/vernast/eco-performance.webp",
        "/vernast/lineup-dryers.webp"
      ],
      "name": "Ontvochtiger TTK 350 S",
      "short": "Performance",
      "stock": 9,
      "sum": "Ons meest gehuurde toestel en de standaard voor nieuwbouw. Droogt chape en pleisterwerk betrouwbaar binnen enkele dagen.",
      "type": "Condensontvochtiger"
    },
    "ttk650": {
      "badge": "Grote volumes",
      "day": 16,
      "img": [
        "/vernast/eco-ultimate.webp",
        "/vernast/lineup-dryers.webp"
      ],
      "name": "Ontvochtiger TTK 650 S",
      "short": "Ultimate",
      "stock": 4,
      "sum": "Het zwaarste toestel in het gamma. Voor grote werven, kelders en waterschade waar elke dag telt.",
      "type": "Condensontvochtiger"
    },
    "ttv4500": {
      "badge": "Versnelt elke droging",
      "day": 4,
      "img": [
        "/vernast/vent-axiaal.webp"
      ],
      "name": "Ventilator TTV 4500",
      "short": "Highflow",
      "stock": 14,
      "sum": "Krachtige bouwventilator met 4 500 m³/u luchtverzet. Zorgt dat de droge lucht ook effectief langs muren en vloeren strijkt.",
      "type": "Bouwventilator · luchtcirculatie"
    }
  },
  "published_at": "2026-12-21T14:49:12.055577+00:00",
  "version": 95
} as const;
