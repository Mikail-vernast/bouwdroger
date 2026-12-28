import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "knokke-heist",
    title: "Bouwdroger huren Knokke-Heist, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Knokke-Heist? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Knokke-Heist",
    kicker: "Knokke-Heist · levering op uw werf",
    rit: { afstand: "circa 120 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Knokke-Heist voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Knokke-Heist",
      alineas: [
        "Vernast levert in Knokke-Heist en in omliggende plaatsen zoals Blankenberge, Damme, De Haan. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Knokke-Heist",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Knokke-Heist, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Knokke-Heist",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["blankenberge", "damme", "de-haan", "brugge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Knokke-Heist?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Knokke-Heist, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Knokke-Heist?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "blankenberge",
    title: "Bouwdroger huren Blankenberge, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Blankenberge? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Blankenberge",
    kicker: "Blankenberge · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Blankenberge voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Blankenberge",
      alineas: [
        "Vernast levert in Blankenberge en in omliggende plaatsen zoals Knokke-Heist, De Haan, Zuienkerke. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Blankenberge",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Blankenberge, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Blankenberge",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["knokke-heist", "de-haan", "zuienkerke", "brugge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Blankenberge?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Blankenberge, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Blankenberge?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "de-haan",
    title: "Bouwdroger huren De Haan, 100% Drooggarantie",
    description:
      "Bouwdroger huren in De Haan? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in De Haan",
    kicker: "De Haan · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in De Haan voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in De Haan",
      alineas: [
        "Vernast levert in De Haan en in omliggende plaatsen zoals Blankenberge, Bredene, Oudenburg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in De Haan",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in De Haan, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit De Haan",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["blankenberge", "bredene", "oudenburg", "jabbeke", "zuienkerke"],
    faq: [
      {
        q: "Hoe regel ik een levering in De Haan?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in De Haan, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in De Haan?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bredene",
    title: "Bouwdroger huren Bredene, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bredene? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bredene",
    kicker: "Bredene · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Bredene voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bredene",
      alineas: [
        "Vernast levert in Bredene en in omliggende plaatsen zoals Oostende, De Haan, Oudenburg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Bredene",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bredene, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bredene",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oostende", "de-haan", "oudenburg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bredene?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bredene, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Bredene?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oostende",
    title: "Bouwdroger huren Oostende, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oostende? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oostende",
    kicker: "Oostende · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Oostende voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oostende",
      alineas: [
        "Vernast levert in Oostende en in omliggende plaatsen zoals Bredene, Middelkerke, Oudenburg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Oostende",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oostende, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oostende",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["bredene", "middelkerke", "oudenburg", "gistel", "de-haan"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oostende?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oostende, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Oostende?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "middelkerke",
    title: "Bouwdroger huren Middelkerke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Middelkerke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Middelkerke",
    kicker: "Middelkerke · levering op uw werf",
    rit: { afstand: "circa 120 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Middelkerke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Middelkerke",
      alineas: [
        "Vernast levert in Middelkerke en in omliggende plaatsen zoals Oostende, Nieuwpoort, Gistel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Middelkerke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Middelkerke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Middelkerke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oostende", "nieuwpoort", "gistel", "diksmuide"],
    faq: [
      {
        q: "Hoe regel ik een levering in Middelkerke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Middelkerke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Middelkerke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nieuwpoort",
    title: "Bouwdroger huren Nieuwpoort, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Nieuwpoort? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Nieuwpoort",
    kicker: "Nieuwpoort · levering op uw werf",
    rit: { afstand: "circa 125 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Nieuwpoort voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Nieuwpoort",
      alineas: [
        "Vernast levert in Nieuwpoort en in omliggende plaatsen zoals Middelkerke, Koksijde, Diksmuide. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Nieuwpoort",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Nieuwpoort, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Nieuwpoort",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["middelkerke", "koksijde", "diksmuide", "veurne"],
    faq: [
      {
        q: "Hoe regel ik een levering in Nieuwpoort?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Nieuwpoort, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Nieuwpoort?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "koksijde",
    title: "Bouwdroger huren Koksijde, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Koksijde? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Koksijde",
    kicker: "Koksijde · levering op uw werf",
    rit: { afstand: "circa 130 km", tijd: "ongeveer een uur en dertig minuten" },
    intro: [
      "Een bouwdroger nodig in Koksijde voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Koksijde",
      alineas: [
        "Vernast levert in Koksijde en in omliggende plaatsen zoals Nieuwpoort, De Panne, Veurne. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Koksijde",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Koksijde, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Koksijde",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["nieuwpoort", "de-panne", "veurne", "alveringem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Koksijde?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Koksijde, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Koksijde?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "de-panne",
    title: "Bouwdroger huren De Panne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in De Panne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in De Panne",
    kicker: "De Panne · levering op uw werf",
    rit: { afstand: "circa 135 km", tijd: "ongeveer een uur en dertig minuten" },
    intro: [
      "Een bouwdroger nodig in De Panne voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in De Panne",
      alineas: [
        "Vernast levert in De Panne en in omliggende plaatsen zoals Koksijde, Veurne, Alveringem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in De Panne",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in De Panne, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit De Panne",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["koksijde", "veurne", "alveringem"],
    faq: [
      {
        q: "Hoe regel ik een levering in De Panne?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in De Panne, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in De Panne?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "brugge",
    title: "Bouwdroger huren Brugge, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Brugge? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Brugge",
    kicker: "Brugge · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Brugge voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Brugge",
      alineas: [
        "Vernast levert in Brugge en in omliggende plaatsen zoals Damme, Zuienkerke, Oostkamp. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Brugge",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Brugge, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Brugge",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["damme", "zuienkerke", "oostkamp", "jabbeke", "beernem", "blankenberge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Brugge?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Brugge, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Brugge?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "damme",
    title: "Bouwdroger huren Damme, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Damme? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Damme",
    kicker: "Damme · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Damme voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Damme",
      alineas: [
        "Vernast levert in Damme en in omliggende plaatsen zoals Brugge, Zuienkerke, Knokke-Heist. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Damme",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Damme, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Damme",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brugge", "zuienkerke", "knokke-heist", "beernem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Damme?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Damme, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Damme?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zuienkerke",
    title: "Bouwdroger huren Zuienkerke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zuienkerke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zuienkerke",
    kicker: "Zuienkerke · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Zuienkerke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zuienkerke",
      alineas: [
        "Vernast levert in Zuienkerke en in omliggende plaatsen zoals Brugge, Damme, Blankenberge. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zuienkerke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zuienkerke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zuienkerke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brugge", "damme", "blankenberge", "de-haan", "jabbeke"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zuienkerke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zuienkerke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Zuienkerke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oudenburg",
    title: "Bouwdroger huren Oudenburg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oudenburg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oudenburg",
    kicker: "Oudenburg · levering op uw werf",
    rit: { afstand: "circa 108 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Oudenburg voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oudenburg",
      alineas: [
        "Vernast levert in Oudenburg en in omliggende plaatsen zoals Gistel, Oostende, Jabbeke. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Oudenburg",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oudenburg, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oudenburg",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["gistel", "oostende", "jabbeke", "ichtegem", "bredene", "de-haan"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oudenburg?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oudenburg, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Oudenburg?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gistel",
    title: "Bouwdroger huren Gistel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gistel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gistel",
    kicker: "Gistel · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Gistel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Gistel",
      alineas: [
        "Vernast levert in Gistel en in omliggende plaatsen zoals Oudenburg, Middelkerke, Ichtegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Gistel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Gistel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Gistel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oudenburg", "middelkerke", "ichtegem", "oostende", "koekelare"],
    faq: [
      {
        q: "Hoe regel ik een levering in Gistel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Gistel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Gistel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ichtegem",
    title: "Bouwdroger huren Ichtegem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ichtegem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ichtegem",
    kicker: "Ichtegem · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Ichtegem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ichtegem",
      alineas: [
        "Vernast levert in Ichtegem en in omliggende plaatsen zoals Gistel, Oudenburg, Torhout. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ichtegem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ichtegem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ichtegem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["gistel", "oudenburg", "torhout", "koekelare", "zedelgem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ichtegem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ichtegem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Ichtegem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jabbeke",
    title: "Bouwdroger huren Jabbeke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Jabbeke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Jabbeke",
    kicker: "Jabbeke · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Jabbeke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Jabbeke",
      alineas: [
        "Vernast levert in Jabbeke en in omliggende plaatsen zoals Brugge, Zedelgem, Oudenburg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Jabbeke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Jabbeke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Jabbeke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brugge", "zedelgem", "oudenburg", "zuienkerke", "ichtegem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Jabbeke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Jabbeke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Jabbeke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zedelgem",
    title: "Bouwdroger huren Zedelgem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zedelgem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zedelgem",
    kicker: "Zedelgem · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Zedelgem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zedelgem",
      alineas: [
        "Vernast levert in Zedelgem en in omliggende plaatsen zoals Jabbeke, Oostkamp, Torhout. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zedelgem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zedelgem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zedelgem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["jabbeke", "oostkamp", "torhout", "ichtegem", "brugge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zedelgem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zedelgem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Zedelgem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oostkamp",
    title: "Bouwdroger huren Oostkamp, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oostkamp? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oostkamp",
    kicker: "Oostkamp · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Oostkamp voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oostkamp",
      alineas: [
        "Vernast levert in Oostkamp en in omliggende plaatsen zoals Brugge, Zedelgem, Beernem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Oostkamp",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oostkamp, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oostkamp",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brugge", "zedelgem", "beernem", "torhout", "wingene"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oostkamp?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oostkamp, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Oostkamp?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beernem",
    title: "Bouwdroger huren Beernem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beernem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beernem",
    kicker: "Beernem · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Beernem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Beernem",
      alineas: [
        "Vernast levert in Beernem en in omliggende plaatsen zoals Oostkamp, Brugge, Damme. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Beernem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Beernem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Beernem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oostkamp", "brugge", "damme", "wingene", "aalter"],
    faq: [
      {
        q: "Hoe regel ik een levering in Beernem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Beernem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Beernem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "torhout",
    title: "Bouwdroger huren Torhout, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Torhout? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Torhout",
    kicker: "Torhout · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Torhout voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Torhout",
      alineas: [
        "Vernast levert in Torhout en in omliggende plaatsen zoals Zedelgem, Ichtegem, Lichtervelde. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Voor een winkel, kantoor of bedrijfsruimte telt naast het volume ook het gebruik van het pand. Geef aan welke zones bereikbaar moeten blijven en wanneer er gewerkt wordt. Bij meerdere afgesloten ruimtes kan een verdeelde opstelling nodig zijn. Een geplande heropening bespreken we vooraf; de vochtmeting bepaalt of de afwerking kan starten.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Torhout",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Torhout, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Torhout",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["zedelgem", "ichtegem", "lichtervelde", "wingene", "kortemark", "oostkamp"],
    faq: [
      {
        q: "Hoe regel ik een levering in Torhout?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Torhout, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan ik een bedrijfsruimte laten drogen tijdens de werken?",
        a: "Bespreek vooraf welke ruimtes in gebruik blijven, de beschikbare stroom en uw planning. We stemmen de plaatsing daarop af. Een grote open ruimte vraagt een andere verdeling dan meerdere afgesloten kamers; alleen de totale vloeroppervlakte is daarom niet voldoende voor het advies."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Torhout?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ieper",
    title: "Bouwdroger huren Ieper, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ieper? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ieper",
    kicker: "Ieper · levering op uw werf",
    rit: { afstand: "circa 135 km", tijd: "ongeveer een uur en een half" },
    intro: [
      "Een bouwdroger nodig in Ieper voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ieper",
      alineas: [
        "Vernast levert in Ieper en in omliggende plaatsen zoals Zonnebeke, Langemark-Poelkapelle, Poperinge. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ieper",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ieper, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ieper",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["zonnebeke", "langemark-poelkapelle", "poperinge", "heuvelland", "mesen", "vleteren"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ieper?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ieper, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Ieper?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zonnebeke",
    title: "Bouwdroger huren Zonnebeke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zonnebeke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zonnebeke",
    kicker: "Zonnebeke · levering op uw werf",
    rit: { afstand: "circa 130 km", tijd: "ongeveer een uur en een half" },
    intro: [
      "Een bouwdroger nodig in Zonnebeke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zonnebeke",
      alineas: [
        "Vernast levert in Zonnebeke en in omliggende plaatsen zoals Ieper, Langemark-Poelkapelle, Moorslede. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zonnebeke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zonnebeke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zonnebeke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ieper", "langemark-poelkapelle", "moorslede", "heuvelland"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zonnebeke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zonnebeke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Zonnebeke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "langemark-poelkapelle",
    title: "Bouwdroger huren Langemark-Poelkapelle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Langemark-Poelkapelle? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Langemark-Poelkapelle",
    kicker: "Langemark-Poelkapelle · levering op uw werf",
    rit: { afstand: "circa 130 km", tijd: "ongeveer een uur en een half" },
    intro: [
      "Een bouwdroger nodig in Langemark-Poelkapelle voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Langemark-Poelkapelle",
      alineas: [
        "Vernast levert in Langemark-Poelkapelle en in omliggende plaatsen zoals Ieper, Zonnebeke, Houthulst. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Langemark-Poelkapelle",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Langemark-Poelkapelle, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Langemark-Poelkapelle",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ieper", "zonnebeke", "houthulst", "staden", "poperinge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Langemark-Poelkapelle?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Langemark-Poelkapelle, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Langemark-Poelkapelle?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "mesen",
    title: "Bouwdroger huren Mesen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Mesen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Mesen",
    kicker: "Mesen · levering op uw werf",
    rit: { afstand: "circa 145 km", tijd: "ongeveer een uur en veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Mesen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Mesen",
      alineas: [
        "Vernast levert in Mesen en in omliggende plaatsen zoals Heuvelland, Ieper, Wervik. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Mesen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Mesen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Mesen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["heuvelland", "ieper", "wervik"],
    faq: [
      {
        q: "Hoe regel ik een levering in Mesen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Mesen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Mesen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heuvelland",
    title: "Bouwdroger huren Heuvelland, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Heuvelland? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Heuvelland",
    kicker: "Heuvelland · levering op uw werf",
    rit: { afstand: "circa 145 km", tijd: "ongeveer een uur en veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Heuvelland voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Heuvelland",
      alineas: [
        "Vernast levert in Heuvelland en in omliggende plaatsen zoals Ieper, Mesen, Poperinge. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Heuvelland",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Heuvelland, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Heuvelland",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ieper", "mesen", "poperinge", "zonnebeke"],
    faq: [
      {
        q: "Hoe regel ik een levering in Heuvelland?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Heuvelland, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Heuvelland?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "poperinge",
    title: "Bouwdroger huren Poperinge, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Poperinge? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Poperinge",
    kicker: "Poperinge · levering op uw werf",
    rit: { afstand: "circa 145 km", tijd: "ongeveer een uur en veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Poperinge voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Poperinge",
      alineas: [
        "Vernast levert in Poperinge en in omliggende plaatsen zoals Ieper, Heuvelland, Vleteren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Poperinge",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Poperinge, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Poperinge",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ieper", "heuvelland", "vleteren", "alveringem", "langemark-poelkapelle"],
    faq: [
      {
        q: "Hoe regel ik een levering in Poperinge?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Poperinge, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Poperinge?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vleteren",
    title: "Bouwdroger huren Vleteren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vleteren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vleteren",
    kicker: "Vleteren · levering op uw werf",
    rit: { afstand: "circa 135 km", tijd: "ongeveer een uur en dertig minuten" },
    intro: [
      "Een bouwdroger nodig in Vleteren voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Vleteren",
      alineas: [
        "Vernast levert in Vleteren en in omliggende plaatsen zoals Poperinge, Lo-Reninge, Alveringem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Vleteren",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Vleteren, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Vleteren",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["poperinge", "lo-reninge", "alveringem", "houthulst", "ieper"],
    faq: [
      {
        q: "Hoe regel ik een levering in Vleteren?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Vleteren, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Vleteren?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "diksmuide",
    title: "Bouwdroger huren Diksmuide, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Diksmuide? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Diksmuide",
    kicker: "Diksmuide · levering op uw werf",
    rit: { afstand: "circa 125 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Diksmuide voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Diksmuide",
      alineas: [
        "Vernast levert in Diksmuide en in omliggende plaatsen zoals Lo-Reninge, Houthulst, Kortemark. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Diksmuide",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Diksmuide, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Diksmuide",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["lo-reninge", "houthulst", "kortemark", "veurne", "middelkerke", "koekelare"],
    faq: [
      {
        q: "Hoe regel ik een levering in Diksmuide?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Diksmuide, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Diksmuide?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "veurne",
    title: "Bouwdroger huren Veurne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Veurne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Veurne",
    kicker: "Veurne · levering op uw werf",
    rit: { afstand: "circa 130 km", tijd: "ongeveer een uur en dertig minuten" },
    intro: [
      "Een bouwdroger nodig in Veurne voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Veurne",
      alineas: [
        "Vernast levert in Veurne en in omliggende plaatsen zoals Diksmuide, Alveringem, Koksijde. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Veurne",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Veurne, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Veurne",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["diksmuide", "alveringem", "koksijde", "nieuwpoort", "de-panne"],
    faq: [
      {
        q: "Hoe regel ik een levering in Veurne?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Veurne, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Veurne?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "alveringem",
    title: "Bouwdroger huren Alveringem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Alveringem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Alveringem",
    kicker: "Alveringem · levering op uw werf",
    rit: { afstand: "circa 135 km", tijd: "ongeveer een uur en dertig minuten" },
    intro: [
      "Een bouwdroger nodig in Alveringem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Alveringem",
      alineas: [
        "Vernast levert in Alveringem en in omliggende plaatsen zoals Veurne, Lo-Reninge, Vleteren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Alveringem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Alveringem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Alveringem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["veurne", "lo-reninge", "vleteren", "poperinge", "koksijde", "de-panne"],
    faq: [
      {
        q: "Hoe regel ik een levering in Alveringem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Alveringem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Alveringem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lo-reninge",
    title: "Bouwdroger huren Lo-Reninge, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lo-Reninge? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lo-Reninge",
    kicker: "Lo-Reninge · levering op uw werf",
    rit: { afstand: "circa 130 km", tijd: "ongeveer een uur en dertig minuten" },
    intro: [
      "Een bouwdroger nodig in Lo-Reninge voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lo-Reninge",
      alineas: [
        "Vernast levert in Lo-Reninge en in omliggende plaatsen zoals Diksmuide, Alveringem, Vleteren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Lo-Reninge",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lo-Reninge, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lo-Reninge",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["diksmuide", "alveringem", "vleteren", "houthulst", "veurne"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lo-Reninge?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lo-Reninge, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Lo-Reninge?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "houthulst",
    title: "Bouwdroger huren Houthulst, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Houthulst? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Houthulst",
    kicker: "Houthulst · levering op uw werf",
    rit: { afstand: "circa 125 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Houthulst voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Houthulst",
      alineas: [
        "Vernast levert in Houthulst en in omliggende plaatsen zoals Diksmuide, Lo-Reninge, Langemark-Poelkapelle. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Houthulst",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Houthulst, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Houthulst",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["diksmuide", "lo-reninge", "langemark-poelkapelle", "staden", "kortemark", "vleteren"],
    faq: [
      {
        q: "Hoe regel ik een levering in Houthulst?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Houthulst, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Houthulst?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kortemark",
    title: "Bouwdroger huren Kortemark, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kortemark? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kortemark",
    kicker: "Kortemark · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Kortemark voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kortemark",
      alineas: [
        "Vernast levert in Kortemark en in omliggende plaatsen zoals Diksmuide, Houthulst, Koekelare. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Kortemark",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kortemark, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kortemark",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["diksmuide", "houthulst", "koekelare", "torhout", "lichtervelde", "staden"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kortemark?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kortemark, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Kortemark?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "koekelare",
    title: "Bouwdroger huren Koekelare, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Koekelare? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Koekelare",
    kicker: "Koekelare · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Koekelare voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Koekelare",
      alineas: [
        "Vernast levert in Koekelare en in omliggende plaatsen zoals Kortemark, Ichtegem, Gistel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Koekelare",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Koekelare, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Koekelare",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kortemark", "ichtegem", "gistel", "diksmuide", "torhout"],
    faq: [
      {
        q: "Hoe regel ik een levering in Koekelare?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Koekelare, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Koekelare?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kortrijk",
    title: "Bouwdroger huren Kortrijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kortrijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kortrijk",
    kicker: "Kortrijk · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Kortrijk voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kortrijk",
      alineas: [
        "Vernast levert in Kortrijk en in omliggende plaatsen zoals Harelbeke, Kuurne, Wevelgem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Kortrijk",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kortrijk, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kortrijk",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["harelbeke", "kuurne", "wevelgem", "zwevegem", "menen", "lendelede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kortrijk?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kortrijk, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Kortrijk?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "harelbeke",
    title: "Bouwdroger huren Harelbeke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Harelbeke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Harelbeke",
    kicker: "Harelbeke · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Harelbeke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Harelbeke",
      alineas: [
        "Vernast levert in Harelbeke en in omliggende plaatsen zoals Kortrijk, Kuurne, Deerlijk. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Harelbeke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Harelbeke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Harelbeke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kortrijk", "kuurne", "deerlijk", "waregem", "lendelede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Harelbeke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Harelbeke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Harelbeke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kuurne",
    title: "Bouwdroger huren Kuurne, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kuurne? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kuurne",
    kicker: "Kuurne · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Kuurne voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kuurne",
      alineas: [
        "Vernast levert in Kuurne en in omliggende plaatsen zoals Kortrijk, Harelbeke, Lendelede. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Kuurne",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kuurne, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kuurne",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kortrijk", "harelbeke", "lendelede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kuurne?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kuurne, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan een bouwdroger op een verdieping geplaatst worden?",
        a: "Dat hangt af van de toegang en het toestel. Meld bij uw aanvraag de verdieping, een eventuele lift en smalle doorgangen. Is er geen vaste trap, bespreek dan vooraf hoe de toestellen boven kunnen komen en welke toeslag van toepassing is."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Kuurne?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "deerlijk",
    title: "Bouwdroger huren Deerlijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Deerlijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Deerlijk",
    kicker: "Deerlijk · levering op uw werf",
    rit: { afstand: "circa 98 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Deerlijk voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Deerlijk",
      alineas: [
        "Vernast levert in Deerlijk en in omliggende plaatsen zoals Harelbeke, Waregem, Anzegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Deerlijk",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Deerlijk, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Deerlijk",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["harelbeke", "waregem", "anzegem", "zwevegem", "kortrijk"],
    faq: [
      {
        q: "Hoe regel ik een levering in Deerlijk?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Deerlijk, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Deerlijk?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lendelede",
    title: "Bouwdroger huren Lendelede, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lendelede? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lendelede",
    kicker: "Lendelede · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Lendelede voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lendelede",
      alineas: [
        "Vernast levert in Lendelede en in omliggende plaatsen zoals Kuurne, Harelbeke, Izegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Lendelede",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lendelede, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lendelede",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kuurne", "harelbeke", "izegem", "ingelmunster", "kortrijk"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lendelede?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lendelede, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Lendelede?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "waregem",
    title: "Bouwdroger huren Waregem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Waregem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Waregem",
    kicker: "Waregem · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Waregem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Waregem",
      alineas: [
        "Vernast levert in Waregem en in omliggende plaatsen zoals Deerlijk, Harelbeke, Anzegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Waregem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Waregem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Waregem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["deerlijk", "harelbeke", "anzegem", "zulte", "dentergem", "wielsbeke"],
    faq: [
      {
        q: "Hoe regel ik een levering in Waregem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Waregem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Waregem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wevelgem",
    title: "Bouwdroger huren Wevelgem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wevelgem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wevelgem",
    kicker: "Wevelgem · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Wevelgem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wevelgem",
      alineas: [
        "Vernast levert in Wevelgem en in omliggende plaatsen zoals Kortrijk, Menen, Wervik. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Wevelgem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wevelgem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wevelgem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kortrijk", "menen", "wervik", "ledegem", "moorslede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wevelgem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wevelgem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Wevelgem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "menen",
    title: "Bouwdroger huren Menen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Menen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Menen",
    kicker: "Menen · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Menen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Menen",
      alineas: [
        "Vernast levert in Menen en in omliggende plaatsen zoals Wevelgem, Wervik, Kortrijk. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Menen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Menen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Menen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["wevelgem", "wervik", "kortrijk"],
    faq: [
      {
        q: "Hoe regel ik een levering in Menen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Menen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Menen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wervik",
    title: "Bouwdroger huren Wervik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wervik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wervik",
    kicker: "Wervik · levering op uw werf",
    rit: { afstand: "circa 120 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Wervik voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wervik",
      alineas: [
        "Vernast levert in Wervik en in omliggende plaatsen zoals Menen, Wevelgem, Ieper. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Wervik",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wervik, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wervik",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["menen", "wevelgem", "ieper", "mesen", "moorslede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wervik?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wervik, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Wervik?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zwevegem",
    title: "Bouwdroger huren Zwevegem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zwevegem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zwevegem",
    kicker: "Zwevegem · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Zwevegem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zwevegem",
      alineas: [
        "Vernast levert in Zwevegem en in omliggende plaatsen zoals Kortrijk, Avelgem, Anzegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zwevegem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zwevegem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zwevegem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kortrijk", "avelgem", "anzegem", "deerlijk", "spiere-helkijn"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zwevegem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zwevegem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Zwevegem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "anzegem",
    title: "Bouwdroger huren Anzegem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Anzegem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Anzegem",
    kicker: "Anzegem · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Anzegem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Anzegem",
      alineas: [
        "Vernast levert in Anzegem en in omliggende plaatsen zoals Waregem, Deerlijk, Zwevegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Anzegem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Anzegem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Anzegem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["waregem", "deerlijk", "zwevegem", "avelgem", "kruisem", "wortegem-petegem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Anzegem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Anzegem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Anzegem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "avelgem",
    title: "Bouwdroger huren Avelgem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Avelgem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Avelgem",
    kicker: "Avelgem · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Avelgem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Avelgem",
      alineas: [
        "Vernast levert in Avelgem en in omliggende plaatsen zoals Zwevegem, Anzegem, Spiere-Helkijn. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Avelgem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Avelgem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Avelgem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["zwevegem", "anzegem", "spiere-helkijn", "kluisbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Avelgem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Avelgem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Avelgem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "spiere-helkijn",
    title: "Bouwdroger huren Spiere-Helkijn, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Spiere-Helkijn? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Spiere-Helkijn",
    kicker: "Spiere-Helkijn · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Spiere-Helkijn voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Spiere-Helkijn",
      alineas: [
        "Vernast levert in Spiere-Helkijn en in omliggende plaatsen zoals Avelgem, Zwevegem, Kluisbergen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Spiere-Helkijn",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Spiere-Helkijn, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Spiere-Helkijn",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["avelgem", "zwevegem", "kluisbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Spiere-Helkijn?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Spiere-Helkijn, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Spiere-Helkijn?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "roeselare",
    title: "Bouwdroger huren Roeselare, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Roeselare? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Roeselare",
    kicker: "Roeselare · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Roeselare voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Roeselare",
      alineas: [
        "Vernast levert in Roeselare en in omliggende plaatsen zoals Izegem, Hooglede, Staden. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Voor een winkel, kantoor of bedrijfsruimte telt naast het volume ook het gebruik van het pand. Geef aan welke zones bereikbaar moeten blijven en wanneer er gewerkt wordt. Bij meerdere afgesloten ruimtes kan een verdeelde opstelling nodig zijn. Een geplande heropening bespreken we vooraf; de vochtmeting bepaalt of de afwerking kan starten.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Roeselare",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Roeselare, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Roeselare",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["izegem", "hooglede", "staden", "ingelmunster", "lichtervelde", "moorslede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Roeselare?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Roeselare, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan ik een bedrijfsruimte laten drogen tijdens de werken?",
        a: "Bespreek vooraf welke ruimtes in gebruik blijven, de beschikbare stroom en uw planning. We stemmen de plaatsing daarop af. Een grote open ruimte vraagt een andere verdeling dan meerdere afgesloten kamers; alleen de totale vloeroppervlakte is daarom niet voldoende voor het advies."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Roeselare?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "izegem",
    title: "Bouwdroger huren Izegem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Izegem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Izegem",
    kicker: "Izegem · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Izegem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Izegem",
      alineas: [
        "Vernast levert in Izegem en in omliggende plaatsen zoals Roeselare, Ingelmunster, Lendelede. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Izegem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Izegem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Izegem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["roeselare", "ingelmunster", "lendelede", "ledegem", "ardooie"],
    faq: [
      {
        q: "Hoe regel ik een levering in Izegem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Izegem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Izegem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ingelmunster",
    title: "Bouwdroger huren Ingelmunster, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ingelmunster? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ingelmunster",
    kicker: "Ingelmunster · levering op uw werf",
    rit: { afstand: "circa 98 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Ingelmunster voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ingelmunster",
      alineas: [
        "Vernast levert in Ingelmunster en in omliggende plaatsen zoals Izegem, Roeselare, Oostrozebeke. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ingelmunster",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ingelmunster, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ingelmunster",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["izegem", "roeselare", "oostrozebeke", "lendelede", "ardooie"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ingelmunster?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ingelmunster, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Ingelmunster?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lichtervelde",
    title: "Bouwdroger huren Lichtervelde, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lichtervelde? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lichtervelde",
    kicker: "Lichtervelde · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Lichtervelde voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lichtervelde",
      alineas: [
        "Vernast levert in Lichtervelde en in omliggende plaatsen zoals Torhout, Hooglede, Roeselare. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Lichtervelde",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lichtervelde, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lichtervelde",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["torhout", "hooglede", "roeselare", "ardooie", "kortemark", "wingene"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lichtervelde?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lichtervelde, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Lichtervelde?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hooglede",
    title: "Bouwdroger huren Hooglede, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hooglede? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hooglede",
    kicker: "Hooglede · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Hooglede voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Hooglede",
      alineas: [
        "Vernast levert in Hooglede en in omliggende plaatsen zoals Roeselare, Lichtervelde, Staden. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Hooglede",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Hooglede, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Hooglede",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["roeselare", "lichtervelde", "staden", "kortemark"],
    faq: [
      {
        q: "Hoe regel ik een levering in Hooglede?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Hooglede, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Hooglede?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "staden",
    title: "Bouwdroger huren Staden, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Staden? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Staden",
    kicker: "Staden · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Staden voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Staden",
      alineas: [
        "Vernast levert in Staden en in omliggende plaatsen zoals Hooglede, Roeselare, Houthulst. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Staden",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Staden, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Staden",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hooglede", "roeselare", "houthulst", "langemark-poelkapelle", "moorslede", "kortemark"],
    faq: [
      {
        q: "Hoe regel ik een levering in Staden?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Staden, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Staden?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "moorslede",
    title: "Bouwdroger huren Moorslede, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Moorslede? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Moorslede",
    kicker: "Moorslede · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Moorslede voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Moorslede",
      alineas: [
        "Vernast levert in Moorslede en in omliggende plaatsen zoals Roeselare, Staden, Ledegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Moorslede",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Moorslede, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Moorslede",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["roeselare", "staden", "ledegem", "wervik", "zonnebeke", "wevelgem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Moorslede?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Moorslede, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Moorslede?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ledegem",
    title: "Bouwdroger huren Ledegem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ledegem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ledegem",
    kicker: "Ledegem · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Ledegem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ledegem",
      alineas: [
        "Vernast levert in Ledegem en in omliggende plaatsen zoals Moorslede, Wevelgem, Izegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ledegem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ledegem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ledegem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["moorslede", "wevelgem", "izegem", "roeselare", "lendelede"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ledegem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ledegem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Ledegem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tielt",
    title: "Bouwdroger huren Tielt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tielt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tielt",
    kicker: "Tielt · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Tielt voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tielt",
      alineas: [
        "Vernast levert in Tielt en in omliggende plaatsen zoals Pittem, Wingene, Ardooie. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Voor een winkel, kantoor of bedrijfsruimte telt naast het volume ook het gebruik van het pand. Geef aan welke zones bereikbaar moeten blijven en wanneer er gewerkt wordt. Bij meerdere afgesloten ruimtes kan een verdeelde opstelling nodig zijn. Een geplande heropening bespreken we vooraf; de vochtmeting bepaalt of de afwerking kan starten.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Tielt",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tielt, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tielt",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["pittem", "wingene", "ardooie", "dentergem", "aalter", "lichtervelde"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tielt?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tielt, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Kan ik een bedrijfsruimte laten drogen tijdens de werken?",
        a: "Bespreek vooraf welke ruimtes in gebruik blijven, de beschikbare stroom en uw planning. We stemmen de plaatsing daarop af. Een grote open ruimte vraagt een andere verdeling dan meerdere afgesloten kamers; alleen de totale vloeroppervlakte is daarom niet voldoende voor het advies."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Tielt?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wingene",
    title: "Bouwdroger huren Wingene, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wingene? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wingene",
    kicker: "Wingene · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Wingene voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wingene",
      alineas: [
        "Vernast levert in Wingene en in omliggende plaatsen zoals Tielt, Pittem, Lichtervelde. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Wingene",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wingene, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wingene",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tielt", "pittem", "lichtervelde", "torhout", "oostkamp", "beernem", "aalter"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wingene?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wingene, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Wingene?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pittem",
    title: "Bouwdroger huren Pittem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pittem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pittem",
    kicker: "Pittem · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Pittem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Pittem",
      alineas: [
        "Vernast levert in Pittem en in omliggende plaatsen zoals Tielt, Ardooie, Wingene. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Pittem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Pittem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Pittem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tielt", "ardooie", "wingene", "lichtervelde"],
    faq: [
      {
        q: "Hoe regel ik een levering in Pittem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Pittem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Pittem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ardooie",
    title: "Bouwdroger huren Ardooie, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ardooie? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ardooie",
    kicker: "Ardooie · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Ardooie voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ardooie",
      alineas: [
        "Vernast levert in Ardooie en in omliggende plaatsen zoals Pittem, Tielt, Roeselare. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ardooie",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ardooie, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ardooie",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["pittem", "tielt", "roeselare", "izegem", "ingelmunster", "lichtervelde"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ardooie?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ardooie, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Ardooie?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dentergem",
    title: "Bouwdroger huren Dentergem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dentergem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dentergem",
    kicker: "Dentergem · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Dentergem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Dentergem",
      alineas: [
        "Vernast levert in Dentergem en in omliggende plaatsen zoals Tielt, Oostrozebeke, Wielsbeke. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Dentergem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Dentergem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Dentergem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tielt", "oostrozebeke", "wielsbeke", "waregem", "zulte", "ardooie"],
    faq: [
      {
        q: "Hoe regel ik een levering in Dentergem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Dentergem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Dentergem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oostrozebeke",
    title: "Bouwdroger huren Oostrozebeke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oostrozebeke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oostrozebeke",
    kicker: "Oostrozebeke · levering op uw werf",
    rit: { afstand: "circa 92 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Oostrozebeke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oostrozebeke",
      alineas: [
        "Vernast levert in Oostrozebeke en in omliggende plaatsen zoals Wielsbeke, Dentergem, Ingelmunster. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Oostrozebeke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oostrozebeke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oostrozebeke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["wielsbeke", "dentergem", "ingelmunster", "izegem", "waregem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oostrozebeke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oostrozebeke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Oostrozebeke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wielsbeke",
    title: "Bouwdroger huren Wielsbeke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wielsbeke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wielsbeke",
    kicker: "Wielsbeke · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Wielsbeke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wielsbeke",
      alineas: [
        "Vernast levert in Wielsbeke en in omliggende plaatsen zoals Oostrozebeke, Dentergem, Waregem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Wielsbeke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wielsbeke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wielsbeke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oostrozebeke", "dentergem", "waregem", "harelbeke", "izegem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wielsbeke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wielsbeke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
      },
      {
        q: "Hoeveel bouwdrogers heb ik nodig?",
        a: "Dat hangt af van het volume, de indeling, het materiaal en de hoeveelheid vocht. Eén open verdieping vraagt een andere opstelling dan meerdere afgesloten kamers. Gebruik de calculator voor uw pakket en vraag advies als uw situatie afwijkt, bijvoorbeeld bij een hoge ruimte of verborgen vocht."
      },
      {
        q: "Hoe weet ik wanneer de vloer of muur droog genoeg is?",
        a: "De huurduur alleen geeft daar geen zekerheid over. Laat het restvocht controleren met een methode die bij het materiaal past. Uw vloerlegger of schilder beoordeelt welke vochtwaarde en eventuele aanvullende meting nodig zijn voordat de gekozen afwerking kan worden aangebracht."
      },
      {
        q: "Lost een bouwdroger een blijvend vochtprobleem op?",
        a: "Een bouwdroger helpt vocht af te voeren, maar herstelt geen lekkage, waterinfiltratie of ontbrekende vochtwering. Laat de oorzaak eerst onderzoeken. Blijft er nieuw water binnenkomen, dan kan het materiaal opnieuw nat worden, ook terwijl de droger werkt."
      },
      {
        q: "Welke stroomvoorziening heb ik nodig?",
        a: "Het aansluitvermogen verschilt per toestel. Controleer de technische fiche en geef door welke aansluiting op uw werf beschikbaar is. Voor de elektrische bouwkachels van 20 en 30 kW is een geschikte 400 V-voeding nodig. Laat bij twijfel de beschikbare capaciteit en beveiliging controleren."
      },
      {
        q: "Kan ik zelf afhalen voor een werf in Wielsbeke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
