import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "hasselt",
    title: "Bouwdroger huren Hasselt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hasselt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hasselt",
    kicker: "Hasselt · levering op uw werf",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Hasselt voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Hasselt",
      alineas: [
        "Vernast levert in Hasselt en in omliggende plaatsen zoals Zonhoven, Diepenbeek, Alken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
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
      kop: "Levering en plaatsing in Hasselt",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Hasselt, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Hasselt",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["zonhoven", "diepenbeek", "alken", "lummen", "herk-de-stad", "genk"],
    faq: [
      {
        q: "Hoe regel ik een levering in Hasselt?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Hasselt, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Hasselt?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "genk",
    title: "Bouwdroger huren Genk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Genk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Genk",
    kicker: "Genk · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Genk voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Genk",
      alineas: [
        "Vernast levert in Genk en in omliggende plaatsen zoals Hasselt, Zonhoven, Diepenbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Genk",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Genk, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Genk",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hasselt", "zonhoven", "diepenbeek", "zutendaal", "as", "oudsbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Genk?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Genk, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Genk?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zonhoven",
    title: "Bouwdroger huren Zonhoven, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zonhoven? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zonhoven",
    kicker: "Zonhoven · levering op uw werf",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Zonhoven voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zonhoven",
      alineas: [
        "Vernast levert in Zonhoven en in omliggende plaatsen zoals Hasselt, Genk, Houthalen-Helchteren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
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
      kop: "Levering en plaatsing in Zonhoven",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zonhoven, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zonhoven",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hasselt", "genk", "houthalen-helchteren", "heusden-zolder", "diepenbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zonhoven?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zonhoven, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Zonhoven?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "diepenbeek",
    title: "Bouwdroger huren Diepenbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Diepenbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Diepenbeek",
    kicker: "Diepenbeek · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Diepenbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Diepenbeek",
      alineas: [
        "Vernast levert in Diepenbeek en in omliggende plaatsen zoals Hasselt, Genk, Zonhoven. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Diepenbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Diepenbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Diepenbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hasselt", "genk", "zonhoven", "bilzen-hoeselt", "alken", "zutendaal"],
    faq: [
      {
        q: "Hoe regel ik een levering in Diepenbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Diepenbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Diepenbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "alken",
    title: "Bouwdroger huren Alken, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Alken? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Alken",
    kicker: "Alken · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Alken voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Alken",
      alineas: [
        "Vernast levert in Alken en in omliggende plaatsen zoals Hasselt, Diepenbeek, Wellen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Alken",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Alken, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Alken",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hasselt", "diepenbeek", "wellen", "nieuwerkerken", "sint-truiden"],
    faq: [
      {
        q: "Hoe regel ik een levering in Alken?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Alken, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Alken?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zutendaal",
    title: "Bouwdroger huren Zutendaal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zutendaal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zutendaal",
    kicker: "Zutendaal · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Zutendaal voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zutendaal",
      alineas: [
        "Vernast levert in Zutendaal en in omliggende plaatsen zoals Genk, Diepenbeek, Lanaken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zutendaal",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zutendaal, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zutendaal",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["genk", "diepenbeek", "lanaken", "maasmechelen", "bilzen-hoeselt", "as"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zutendaal?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zutendaal, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Zutendaal?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lummen",
    title: "Bouwdroger huren Lummen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lummen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lummen",
    kicker: "Lummen · levering op uw werf",
    rit: { afstand: "circa 75 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Lummen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lummen",
      alineas: [
        "Vernast levert in Lummen en in omliggende plaatsen zoals Herk-de-Stad, Halen, Heusden-Zolder. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Lummen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lummen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lummen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["herk-de-stad", "halen", "heusden-zolder", "beringen", "hasselt", "tessenderlo-ham"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lummen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lummen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Lummen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "herk-de-stad",
    title: "Bouwdroger huren Herk-de-Stad, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Herk-de-Stad? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Herk-de-Stad",
    kicker: "Herk-de-Stad · levering op uw werf",
    rit: { afstand: "circa 70 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Herk-de-Stad voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Herk-de-Stad",
      alineas: [
        "Vernast levert in Herk-de-Stad en in omliggende plaatsen zoals Halen, Lummen, Nieuwerkerken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Herk-de-Stad",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Herk-de-Stad, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Herk-de-Stad",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["halen", "lummen", "nieuwerkerken", "hasselt", "geetbets", "diest"],
    faq: [
      {
        q: "Hoe regel ik een levering in Herk-de-Stad?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Herk-de-Stad, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Herk-de-Stad?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "halen",
    title: "Bouwdroger huren Halen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Halen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Halen",
    kicker: "Halen · levering op uw werf",
    rit: { afstand: "circa 70 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Halen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Halen",
      alineas: [
        "Vernast levert in Halen en in omliggende plaatsen zoals Herk-de-Stad, Lummen, Diest. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Halen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Halen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Halen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["herk-de-stad", "lummen", "diest", "geetbets", "scherpenheuvel-zichem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Halen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Halen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Halen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nieuwerkerken",
    title: "Bouwdroger huren Nieuwerkerken, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Nieuwerkerken? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Nieuwerkerken",
    kicker: "Nieuwerkerken · levering op uw werf",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Nieuwerkerken voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Nieuwerkerken",
      alineas: [
        "Vernast levert in Nieuwerkerken en in omliggende plaatsen zoals Sint-Truiden, Alken, Herk-de-Stad. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Nieuwerkerken",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Nieuwerkerken, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Nieuwerkerken",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-truiden", "alken", "herk-de-stad", "geetbets", "wellen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Nieuwerkerken?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Nieuwerkerken, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Nieuwerkerken?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tessenderlo-ham",
    title: "Bouwdroger huren Tessenderlo-Ham, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tessenderlo-Ham? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tessenderlo-Ham",
    kicker: "Tessenderlo-Ham · levering op uw werf",
    rit: { afstand: "circa 55 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Tessenderlo-Ham voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tessenderlo-Ham",
      alineas: [
        "Vernast levert in Tessenderlo-Ham en in omliggende plaatsen zoals Beringen, Lummen, Leopoldsburg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Tessenderlo-Ham",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tessenderlo-Ham, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tessenderlo-Ham",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["beringen", "lummen", "leopoldsburg", "laakdal", "meerhout", "balen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tessenderlo-Ham?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tessenderlo-Ham, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Tessenderlo-Ham?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beringen",
    title: "Bouwdroger huren Beringen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beringen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beringen",
    kicker: "Beringen · levering op uw werf",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Beringen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Beringen",
      alineas: [
        "Vernast levert in Beringen en in omliggende plaatsen zoals Heusden-Zolder, Tessenderlo-Ham, Leopoldsburg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Beringen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Beringen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Beringen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["heusden-zolder", "tessenderlo-ham", "leopoldsburg", "lummen", "hechtel-eksel"],
    faq: [
      {
        q: "Hoe regel ik een levering in Beringen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Beringen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Beringen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heusden-zolder",
    title: "Bouwdroger huren Heusden-Zolder, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Heusden-Zolder? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Heusden-Zolder",
    kicker: "Heusden-Zolder · levering op uw werf",
    rit: { afstand: "circa 70 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Heusden-Zolder voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Heusden-Zolder",
      alineas: [
        "Vernast levert in Heusden-Zolder en in omliggende plaatsen zoals Beringen, Zonhoven, Houthalen-Helchteren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Heusden-Zolder",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Heusden-Zolder, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Heusden-Zolder",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["beringen", "zonhoven", "houthalen-helchteren", "lummen", "hasselt"],
    faq: [
      {
        q: "Hoe regel ik een levering in Heusden-Zolder?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Heusden-Zolder, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Heusden-Zolder?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "houthalen-helchteren",
    title: "Bouwdroger huren Houthalen-Helchteren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Houthalen-Helchteren? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Houthalen-Helchteren",
    kicker: "Houthalen-Helchteren · levering op uw werf",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Houthalen-Helchteren voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Houthalen-Helchteren",
      alineas: [
        "Vernast levert in Houthalen-Helchteren en in omliggende plaatsen zoals Heusden-Zolder, Zonhoven, Hechtel-Eksel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Houthalen-Helchteren",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Houthalen-Helchteren, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Houthalen-Helchteren",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["heusden-zolder", "zonhoven", "hechtel-eksel", "peer", "oudsbergen", "genk"],
    faq: [
      {
        q: "Hoe regel ik een levering in Houthalen-Helchteren?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Houthalen-Helchteren, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Houthalen-Helchteren?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "leopoldsburg",
    title: "Bouwdroger huren Leopoldsburg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Leopoldsburg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Leopoldsburg",
    kicker: "Leopoldsburg · levering op uw werf",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Leopoldsburg voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Leopoldsburg",
      alineas: [
        "Vernast levert in Leopoldsburg en in omliggende plaatsen zoals Beringen, Hechtel-Eksel, Tessenderlo-Ham. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Leopoldsburg",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Leopoldsburg, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Leopoldsburg",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["beringen", "hechtel-eksel", "tessenderlo-ham", "balen", "peer"],
    faq: [
      {
        q: "Hoe regel ik een levering in Leopoldsburg?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Leopoldsburg, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Leopoldsburg?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hechtel-eksel",
    title: "Bouwdroger huren Hechtel-Eksel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hechtel-Eksel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hechtel-Eksel",
    kicker: "Hechtel-Eksel · levering op uw werf",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Hechtel-Eksel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Hechtel-Eksel",
      alineas: [
        "Vernast levert in Hechtel-Eksel en in omliggende plaatsen zoals Leopoldsburg, Peer, Houthalen-Helchteren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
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
      kop: "Levering en plaatsing in Hechtel-Eksel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Hechtel-Eksel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Hechtel-Eksel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leopoldsburg", "peer", "houthalen-helchteren", "pelt", "beringen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Hechtel-Eksel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Hechtel-Eksel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Hechtel-Eksel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lommel",
    title: "Bouwdroger huren Lommel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lommel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lommel",
    kicker: "Lommel · levering op uw werf",
    rit: { afstand: "circa 75 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Lommel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lommel",
      alineas: [
        "Vernast levert in Lommel en in omliggende plaatsen zoals Pelt, Hechtel-Eksel, Hamont-Achel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Lommel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lommel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lommel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["pelt", "hechtel-eksel", "hamont-achel", "balen", "mol"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lommel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lommel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Lommel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "peer",
    title: "Bouwdroger huren Peer, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Peer? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Peer",
    kicker: "Peer · levering op uw werf",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Peer voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Peer",
      alineas: [
        "Vernast levert in Peer en in omliggende plaatsen zoals Hechtel-Eksel, Pelt, Bocholt. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Peer",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Peer, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Peer",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hechtel-eksel", "pelt", "bocholt", "bree", "oudsbergen", "leopoldsburg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Peer?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Peer, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Peer?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pelt",
    title: "Bouwdroger huren Pelt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pelt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pelt",
    kicker: "Pelt · levering op uw werf",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Pelt voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Pelt",
      alineas: [
        "Vernast levert in Pelt en in omliggende plaatsen zoals Lommel, Hechtel-Eksel, Peer. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Pelt",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Pelt, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Pelt",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["lommel", "hechtel-eksel", "peer", "hamont-achel", "bocholt"],
    faq: [
      {
        q: "Hoe regel ik een levering in Pelt?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Pelt, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Pelt?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hamont-achel",
    title: "Bouwdroger huren Hamont-Achel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hamont-Achel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hamont-Achel",
    kicker: "Hamont-Achel · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Hamont-Achel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Hamont-Achel",
      alineas: [
        "Vernast levert in Hamont-Achel en in omliggende plaatsen zoals Pelt, Lommel, Bocholt. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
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
      kop: "Levering en plaatsing in Hamont-Achel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Hamont-Achel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Hamont-Achel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["pelt", "lommel", "bocholt"],
    faq: [
      {
        q: "Hoe regel ik een levering in Hamont-Achel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Hamont-Achel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Hamont-Achel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bocholt",
    title: "Bouwdroger huren Bocholt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bocholt? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bocholt",
    kicker: "Bocholt · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Bocholt voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bocholt",
      alineas: [
        "Vernast levert in Bocholt en in omliggende plaatsen zoals Peer, Bree, Pelt. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Bocholt",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bocholt, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bocholt",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["peer", "bree", "pelt", "hamont-achel", "kinrooi"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bocholt?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bocholt, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bocholt?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bree",
    title: "Bouwdroger huren Bree, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bree? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bree",
    kicker: "Bree · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Bree voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bree",
      alineas: [
        "Vernast levert in Bree en in omliggende plaatsen zoals Bocholt, Peer, Oudsbergen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Bree",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bree, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bree",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["bocholt", "peer", "oudsbergen", "kinrooi", "maaseik", "dilsen-stokkem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bree?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bree, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bree?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oudsbergen",
    title: "Bouwdroger huren Oudsbergen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oudsbergen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oudsbergen",
    kicker: "Oudsbergen · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Oudsbergen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oudsbergen",
      alineas: [
        "Vernast levert in Oudsbergen en in omliggende plaatsen zoals As, Peer, Bree. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Oudsbergen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oudsbergen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oudsbergen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["as", "peer", "bree", "houthalen-helchteren", "genk", "dilsen-stokkem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oudsbergen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oudsbergen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Oudsbergen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "as",
    title: "Bouwdroger huren As, 100% Drooggarantie",
    description:
      "Bouwdroger huren in As? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in As",
    kicker: "As · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in As voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in As",
      alineas: [
        "Vernast levert in As en in omliggende plaatsen zoals Oudsbergen, Genk, Zutendaal. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in As",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in As, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit As",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oudsbergen", "genk", "zutendaal", "maasmechelen", "dilsen-stokkem"],
    faq: [
      {
        q: "Hoe regel ik een levering in As?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in As, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in As?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "maaseik",
    title: "Bouwdroger huren Maaseik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Maaseik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Maaseik",
    kicker: "Maaseik · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Maaseik voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Maaseik",
      alineas: [
        "Vernast levert in Maaseik en in omliggende plaatsen zoals Kinrooi, Dilsen-Stokkem, Bree. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Maaseik",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Maaseik, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Maaseik",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kinrooi", "dilsen-stokkem", "bree", "oudsbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Maaseik?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Maaseik, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Maaseik?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kinrooi",
    title: "Bouwdroger huren Kinrooi, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kinrooi? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kinrooi",
    kicker: "Kinrooi · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Kinrooi voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kinrooi",
      alineas: [
        "Vernast levert in Kinrooi en in omliggende plaatsen zoals Maaseik, Bocholt, Bree. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Kinrooi",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kinrooi, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kinrooi",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["maaseik", "bocholt", "bree"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kinrooi?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kinrooi, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Kinrooi?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dilsen-stokkem",
    title: "Bouwdroger huren Dilsen-Stokkem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dilsen-Stokkem? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dilsen-Stokkem",
    kicker: "Dilsen-Stokkem · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Dilsen-Stokkem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Dilsen-Stokkem",
      alineas: [
        "Vernast levert in Dilsen-Stokkem en in omliggende plaatsen zoals Maaseik, Maasmechelen, As. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Dilsen-Stokkem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Dilsen-Stokkem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Dilsen-Stokkem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["maaseik", "maasmechelen", "as", "oudsbergen", "bree"],
    faq: [
      {
        q: "Hoe regel ik een levering in Dilsen-Stokkem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Dilsen-Stokkem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Dilsen-Stokkem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "maasmechelen",
    title: "Bouwdroger huren Maasmechelen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Maasmechelen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Maasmechelen",
    kicker: "Maasmechelen · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Maasmechelen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Maasmechelen",
      alineas: [
        "Vernast levert in Maasmechelen en in omliggende plaatsen zoals Dilsen-Stokkem, Lanaken, As. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Maasmechelen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Maasmechelen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Maasmechelen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["dilsen-stokkem", "lanaken", "as", "zutendaal", "oudsbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Maasmechelen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Maasmechelen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Maasmechelen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lanaken",
    title: "Bouwdroger huren Lanaken, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lanaken? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lanaken",
    kicker: "Lanaken · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Lanaken voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lanaken",
      alineas: [
        "Vernast levert in Lanaken en in omliggende plaatsen zoals Maasmechelen, Zutendaal, Bilzen-Hoeselt. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Lanaken",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lanaken, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lanaken",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["maasmechelen", "zutendaal", "bilzen-hoeselt", "riemst"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lanaken?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lanaken, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Lanaken?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-truiden",
    title: "Bouwdroger huren Sint-Truiden, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Truiden? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Truiden",
    kicker: "Sint-Truiden · levering op uw werf",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Truiden voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Truiden",
      alineas: [
        "Vernast levert in Sint-Truiden en in omliggende plaatsen zoals Nieuwerkerken, Gingelom, Heers. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Sint-Truiden",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Truiden, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Truiden",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["nieuwerkerken", "gingelom", "heers", "wellen", "alken", "tongeren-borgloon"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Truiden?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Truiden, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Truiden?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tongeren-borgloon",
    title: "Bouwdroger huren Tongeren-Borgloon, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tongeren-Borgloon? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tongeren-Borgloon",
    kicker: "Tongeren-Borgloon · levering op uw werf",
    rit: { afstand: "circa 105 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Tongeren-Borgloon voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tongeren-Borgloon",
      alineas: [
        "Vernast levert in Tongeren-Borgloon en in omliggende plaatsen zoals Bilzen-Hoeselt, Riemst, Heers. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Tongeren-Borgloon",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tongeren-Borgloon, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tongeren-Borgloon",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["bilzen-hoeselt", "riemst", "heers", "wellen", "sint-truiden", "herstappe"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tongeren-Borgloon?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tongeren-Borgloon, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Tongeren-Borgloon?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bilzen-hoeselt",
    title: "Bouwdroger huren Bilzen-Hoeselt, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bilzen-Hoeselt? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bilzen-Hoeselt",
    kicker: "Bilzen-Hoeselt · levering op uw werf",
    rit: { afstand: "circa 100 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Bilzen-Hoeselt voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bilzen-Hoeselt",
      alineas: [
        "Vernast levert in Bilzen-Hoeselt en in omliggende plaatsen zoals Tongeren-Borgloon, Riemst, Diepenbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Bilzen-Hoeselt",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bilzen-Hoeselt, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bilzen-Hoeselt",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tongeren-borgloon", "riemst", "diepenbeek", "zutendaal", "lanaken", "wellen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bilzen-Hoeselt?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bilzen-Hoeselt, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bilzen-Hoeselt?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "riemst",
    title: "Bouwdroger huren Riemst, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Riemst? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Riemst",
    kicker: "Riemst · levering op uw werf",
    rit: { afstand: "circa 115 km", tijd: "ongeveer een uur en twintig minuten" },
    intro: [
      "Een bouwdroger nodig in Riemst voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Riemst",
      alineas: [
        "Vernast levert in Riemst en in omliggende plaatsen zoals Tongeren-Borgloon, Bilzen-Hoeselt, Lanaken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Riemst",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Riemst, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Riemst",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tongeren-borgloon", "bilzen-hoeselt", "lanaken", "voeren", "herstappe"],
    faq: [
      {
        q: "Hoe regel ik een levering in Riemst?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Riemst, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Riemst?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wellen",
    title: "Bouwdroger huren Wellen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wellen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wellen",
    kicker: "Wellen · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Wellen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wellen",
      alineas: [
        "Vernast levert in Wellen en in omliggende plaatsen zoals Sint-Truiden, Alken, Tongeren-Borgloon. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Wellen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wellen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wellen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-truiden", "alken", "tongeren-borgloon", "heers", "nieuwerkerken"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wellen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wellen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Wellen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heers",
    title: "Bouwdroger huren Heers, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Heers? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Heers",
    kicker: "Heers · levering op uw werf",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur en tien minuten" },
    intro: [
      "Een bouwdroger nodig in Heers voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Heers",
      alineas: [
        "Vernast levert in Heers en in omliggende plaatsen zoals Sint-Truiden, Gingelom, Wellen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Heers",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Heers, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Heers",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-truiden", "gingelom", "wellen", "tongeren-borgloon"],
    faq: [
      {
        q: "Hoe regel ik een levering in Heers?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Heers, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Heers?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gingelom",
    title: "Bouwdroger huren Gingelom, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gingelom? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gingelom",
    kicker: "Gingelom · levering op uw werf",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Gingelom voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Gingelom",
      alineas: [
        "Vernast levert in Gingelom en in omliggende plaatsen zoals Sint-Truiden, Heers, Nieuwerkerken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Gingelom",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Gingelom, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Gingelom",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-truiden", "heers", "nieuwerkerken"],
    faq: [
      {
        q: "Hoe regel ik een levering in Gingelom?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Gingelom, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Gingelom?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "herstappe",
    title: "Bouwdroger huren Herstappe, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Herstappe? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Herstappe",
    kicker: "Herstappe · levering op uw werf",
    rit: { afstand: "circa 110 km", tijd: "ongeveer een uur en een kwartier" },
    intro: [
      "Een bouwdroger nodig in Herstappe voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Herstappe",
      alineas: [
        "Vernast levert in Herstappe en in omliggende plaatsen zoals Tongeren-Borgloon, Riemst. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Herstappe",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Herstappe, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Herstappe",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tongeren-borgloon", "riemst"],
    faq: [
      {
        q: "Hoe regel ik een levering in Herstappe?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Herstappe, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Herstappe?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "voeren",
    title: "Bouwdroger huren Voeren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Voeren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Voeren",
    kicker: "Voeren · levering op uw werf",
    rit: { afstand: "circa 140 km", tijd: "ongeveer twee uur" },
    intro: [
      "Een bouwdroger huren in Voeren voor nieuwbouw, renovatie of waterschade? Vernast levert en plaatst de toestellen op uw werf. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online en neem contact op om het levermoment op uw adres af te spreken."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Voeren",
      alineas: [
        "Vernast levert in Voeren en in omliggende plaatsen zoals Riemst, Tongeren-Borgloon. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Voeren",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Voeren, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Voeren",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["riemst", "tongeren-borgloon"],
    faq: [
      {
        q: "Hoe regel ik een levering in Voeren?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Voeren, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Voeren?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
