import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "zemst",
    title: "Bouwdroger huren Zemst, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zemst? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zemst",
    kicker: "Zemst · levering op uw werf",
    rit: { afstand: "circa 28 km", tijd: "ongeveer een halfuur" },
    intro: [
      "Een bouwdroger nodig in Zemst voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zemst",
      alineas: [
        "Vernast levert in Zemst en in omliggende plaatsen zoals Mechelen, Grimbergen, Kampenhout. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Zemst",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zemst, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zemst",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["mechelen", "grimbergen", "kampenhout", "boortmeerbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zemst?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zemst, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Zemst?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "meise",
    title: "Bouwdroger huren Meise, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Meise? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Meise",
    kicker: "Meise · levering op uw werf",
    rit: { afstand: "circa 30 km", tijd: "ongeveer een halfuur" },
    intro: [
      "Een bouwdroger nodig in Meise voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Meise",
      alineas: [
        "Vernast levert in Meise en in omliggende plaatsen zoals Grimbergen, Wemmel, Londerzeel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Meise",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Meise, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Meise",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["grimbergen", "wemmel", "londerzeel", "kapelle-op-den-bos"],
    faq: [
      {
        q: "Hoe regel ik een levering in Meise?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Meise, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Meise?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "grimbergen",
    title: "Bouwdroger huren Grimbergen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Grimbergen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Grimbergen",
    kicker: "Grimbergen · levering op uw werf",
    rit: { afstand: "circa 33 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Grimbergen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Grimbergen",
      alineas: [
        "Vernast levert in Grimbergen en in omliggende plaatsen zoals Meise, Wemmel, Vilvoorde. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Grimbergen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Grimbergen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Grimbergen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["meise", "wemmel", "vilvoorde", "zemst", "kapelle-op-den-bos"],
    faq: [
      {
        q: "Hoe regel ik een levering in Grimbergen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Grimbergen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Grimbergen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wemmel",
    title: "Bouwdroger huren Wemmel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wemmel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wemmel",
    kicker: "Wemmel · levering op uw werf",
    rit: { afstand: "circa 33 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Wemmel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wemmel",
      alineas: [
        "Vernast levert in Wemmel en in omliggende plaatsen zoals Grimbergen, Meise, Asse. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Wemmel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wemmel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wemmel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["grimbergen", "meise", "asse", "merchtem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wemmel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wemmel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Wemmel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vilvoorde",
    title: "Bouwdroger huren Vilvoorde, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vilvoorde? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vilvoorde",
    kicker: "Vilvoorde · levering op uw werf",
    rit: { afstand: "circa 35 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Vilvoorde voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Vilvoorde",
      alineas: [
        "Vernast levert in Vilvoorde en in omliggende plaatsen zoals Machelen, Grimbergen, Zaventem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Vilvoorde",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Vilvoorde, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Vilvoorde",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["machelen", "grimbergen", "zaventem", "steenokkerzeel", "zemst"],
    faq: [
      {
        q: "Hoe regel ik een levering in Vilvoorde?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Vilvoorde, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Vilvoorde?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "machelen",
    title: "Bouwdroger huren Machelen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Machelen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Machelen",
    kicker: "Machelen · levering op uw werf",
    rit: { afstand: "circa 37 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Machelen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Machelen",
      alineas: [
        "Vernast levert in Machelen en in omliggende plaatsen zoals Vilvoorde, Zaventem, Steenokkerzeel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Machelen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Machelen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Machelen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["vilvoorde", "zaventem", "steenokkerzeel", "grimbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Machelen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Machelen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Machelen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kampenhout",
    title: "Bouwdroger huren Kampenhout, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kampenhout? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kampenhout",
    kicker: "Kampenhout · levering op uw werf",
    rit: { afstand: "circa 38 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Kampenhout voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kampenhout",
      alineas: [
        "Vernast levert in Kampenhout en in omliggende plaatsen zoals Steenokkerzeel, Zemst, Haacht. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Kampenhout",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kampenhout, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kampenhout",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["steenokkerzeel", "zemst", "haacht", "boortmeerbeek", "kortenberg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kampenhout?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kampenhout, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Kampenhout?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zaventem",
    title: "Bouwdroger huren Zaventem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zaventem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zaventem",
    kicker: "Zaventem · levering op uw werf",
    rit: { afstand: "circa 40 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Zaventem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zaventem",
      alineas: [
        "Vernast levert in Zaventem en in omliggende plaatsen zoals Machelen, Steenokkerzeel, Kortenberg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zaventem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zaventem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zaventem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["machelen", "steenokkerzeel", "kortenberg", "wezembeek-oppem", "vilvoorde"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zaventem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zaventem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Zaventem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "steenokkerzeel",
    title: "Bouwdroger huren Steenokkerzeel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Steenokkerzeel? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Steenokkerzeel",
    kicker: "Steenokkerzeel · levering op uw werf",
    rit: { afstand: "circa 42 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Steenokkerzeel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Steenokkerzeel",
      alineas: [
        "Vernast levert in Steenokkerzeel en in omliggende plaatsen zoals Zaventem, Machelen, Kampenhout. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Steenokkerzeel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Steenokkerzeel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Steenokkerzeel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["zaventem", "machelen", "kampenhout", "vilvoorde", "kortenberg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Steenokkerzeel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Steenokkerzeel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Steenokkerzeel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kortenberg",
    title: "Bouwdroger huren Kortenberg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kortenberg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kortenberg",
    kicker: "Kortenberg · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Kortenberg voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kortenberg",
      alineas: [
        "Vernast levert in Kortenberg en in omliggende plaatsen zoals Steenokkerzeel, Kampenhout, Zaventem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Kortenberg",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kortenberg, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kortenberg",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["steenokkerzeel", "kampenhout", "zaventem", "bertem", "herent"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kortenberg?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kortenberg, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Kortenberg?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kraainem",
    title: "Bouwdroger huren Kraainem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kraainem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kraainem",
    kicker: "Kraainem · levering op uw werf",
    rit: { afstand: "circa 42 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Kraainem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kraainem",
      alineas: [
        "Vernast levert in Kraainem en in omliggende plaatsen zoals Wezembeek-Oppem, Zaventem, Tervuren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Kraainem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kraainem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kraainem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["wezembeek-oppem", "zaventem", "tervuren"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kraainem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kraainem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Kraainem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wezembeek-oppem",
    title: "Bouwdroger huren Wezembeek-Oppem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Wezembeek-Oppem? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Wezembeek-Oppem",
    kicker: "Wezembeek-Oppem · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Wezembeek-Oppem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Wezembeek-Oppem",
      alineas: [
        "Vernast levert in Wezembeek-Oppem en in omliggende plaatsen zoals Kraainem, Tervuren, Zaventem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Wezembeek-Oppem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Wezembeek-Oppem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Wezembeek-Oppem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kraainem", "tervuren", "zaventem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Wezembeek-Oppem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Wezembeek-Oppem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Wezembeek-Oppem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tervuren",
    title: "Bouwdroger huren Tervuren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tervuren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tervuren",
    kicker: "Tervuren · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Tervuren voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tervuren",
      alineas: [
        "Vernast levert in Tervuren en in omliggende plaatsen zoals Wezembeek-Oppem, Overijse, Huldenberg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Tervuren",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tervuren, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tervuren",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["wezembeek-oppem", "overijse", "huldenberg", "bertem", "kraainem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tervuren?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tervuren, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Tervuren?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hoeilaart",
    title: "Bouwdroger huren Hoeilaart, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hoeilaart? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hoeilaart",
    kicker: "Hoeilaart · levering op uw werf",
    rit: { afstand: "circa 50 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Hoeilaart voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Hoeilaart",
      alineas: [
        "Vernast levert in Hoeilaart en in omliggende plaatsen zoals Overijse, Sint-Genesius-Rode, Tervuren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Hoeilaart",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Hoeilaart, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Hoeilaart",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["overijse", "sint-genesius-rode", "tervuren", "linkebeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Hoeilaart?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Hoeilaart, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Hoeilaart?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "overijse",
    title: "Bouwdroger huren Overijse, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Overijse? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Overijse",
    kicker: "Overijse · levering op uw werf",
    rit: { afstand: "circa 52 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Overijse voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Overijse",
      alineas: [
        "Vernast levert in Overijse en in omliggende plaatsen zoals Hoeilaart, Tervuren, Huldenberg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Overijse",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Overijse, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Overijse",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hoeilaart", "tervuren", "huldenberg", "sint-genesius-rode"],
    faq: [
      {
        q: "Hoe regel ik een levering in Overijse?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Overijse, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Overijse?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-genesius-rode",
    title: "Bouwdroger huren Sint-Genesius-Rode, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Genesius-Rode? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Genesius-Rode",
    kicker: "Sint-Genesius-Rode · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Genesius-Rode voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Genesius-Rode",
      alineas: [
        "Vernast levert in Sint-Genesius-Rode en in omliggende plaatsen zoals Linkebeek, Beersel, Hoeilaart. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Sint-Genesius-Rode",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Genesius-Rode, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Genesius-Rode",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["linkebeek", "beersel", "hoeilaart", "overijse", "drogenbos"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Genesius-Rode?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Genesius-Rode, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Genesius-Rode?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "drogenbos",
    title: "Bouwdroger huren Drogenbos, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Drogenbos? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Drogenbos",
    kicker: "Drogenbos · levering op uw werf",
    rit: { afstand: "circa 42 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Drogenbos voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Drogenbos",
      alineas: [
        "Vernast levert in Drogenbos en in omliggende plaatsen zoals Linkebeek, Sint-Genesius-Rode, Beersel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Drogenbos",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Drogenbos, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Drogenbos",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["linkebeek", "sint-genesius-rode", "beersel", "sint-pieters-leeuw"],
    faq: [
      {
        q: "Hoe regel ik een levering in Drogenbos?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Drogenbos, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Drogenbos?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "linkebeek",
    title: "Bouwdroger huren Linkebeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Linkebeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Linkebeek",
    kicker: "Linkebeek · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Linkebeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Linkebeek",
      alineas: [
        "Vernast levert in Linkebeek en in omliggende plaatsen zoals Drogenbos, Sint-Genesius-Rode, Beersel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Linkebeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Linkebeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Linkebeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["drogenbos", "sint-genesius-rode", "beersel", "hoeilaart"],
    faq: [
      {
        q: "Hoe regel ik een levering in Linkebeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Linkebeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Linkebeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "asse",
    title: "Bouwdroger huren Asse, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Asse? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Asse",
    kicker: "Asse · levering op uw werf",
    rit: { afstand: "circa 35 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Asse voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Asse",
      alineas: [
        "Vernast levert in Asse en in omliggende plaatsen zoals Ternat, Merchtem, Dilbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Asse",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Asse, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Asse",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ternat", "merchtem", "dilbeek", "opwijk", "wemmel"],
    faq: [
      {
        q: "Hoe regel ik een levering in Asse?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Asse, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Asse?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ternat",
    title: "Bouwdroger huren Ternat, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ternat? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ternat",
    kicker: "Ternat · levering op uw werf",
    rit: { afstand: "circa 40 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Ternat voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ternat",
      alineas: [
        "Vernast levert in Ternat en in omliggende plaatsen zoals Asse, Dilbeek, Liedekerke. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Ternat",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ternat, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ternat",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["asse", "dilbeek", "liedekerke", "roosdaal", "affligem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ternat?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ternat, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Ternat?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dilbeek",
    title: "Bouwdroger huren Dilbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dilbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dilbeek",
    kicker: "Dilbeek · levering op uw werf",
    rit: { afstand: "circa 42 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Dilbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Dilbeek",
      alineas: [
        "Vernast levert in Dilbeek en in omliggende plaatsen zoals Asse, Ternat, Sint-Pieters-Leeuw. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Dilbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Dilbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Dilbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["asse", "ternat", "sint-pieters-leeuw", "lennik"],
    faq: [
      {
        q: "Hoe regel ik een levering in Dilbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Dilbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Dilbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-pieters-leeuw",
    title: "Bouwdroger huren Sint-Pieters-Leeuw, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Pieters-Leeuw? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Pieters-Leeuw",
    kicker: "Sint-Pieters-Leeuw · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Pieters-Leeuw voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Pieters-Leeuw",
      alineas: [
        "Vernast levert in Sint-Pieters-Leeuw en in omliggende plaatsen zoals Dilbeek, Beersel, Halle. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Sint-Pieters-Leeuw",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Pieters-Leeuw, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Pieters-Leeuw",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["dilbeek", "beersel", "halle", "lennik", "drogenbos"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Pieters-Leeuw?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Pieters-Leeuw, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Pieters-Leeuw?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beersel",
    title: "Bouwdroger huren Beersel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beersel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beersel",
    kicker: "Beersel · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Beersel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Beersel",
      alineas: [
        "Vernast levert in Beersel en in omliggende plaatsen zoals Sint-Pieters-Leeuw, Halle, Sint-Genesius-Rode. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Beersel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Beersel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Beersel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-pieters-leeuw", "halle", "sint-genesius-rode", "linkebeek", "drogenbos"],
    faq: [
      {
        q: "Hoe regel ik een levering in Beersel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Beersel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Beersel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "liedekerke",
    title: "Bouwdroger huren Liedekerke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Liedekerke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Liedekerke",
    kicker: "Liedekerke · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Liedekerke voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Liedekerke",
      alineas: [
        "Vernast levert in Liedekerke en in omliggende plaatsen zoals Ternat, Roosdaal, Affligem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Liedekerke",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Liedekerke, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Liedekerke",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ternat", "roosdaal", "affligem", "denderleeuw", "asse"],
    faq: [
      {
        q: "Hoe regel ik een levering in Liedekerke?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Liedekerke, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Liedekerke?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lennik",
    title: "Bouwdroger huren Lennik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lennik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lennik",
    kicker: "Lennik · levering op uw werf",
    rit: { afstand: "circa 47 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Lennik voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lennik",
      alineas: [
        "Vernast levert in Lennik en in omliggende plaatsen zoals Dilbeek, Roosdaal, Pepingen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Lennik",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lennik, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lennik",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["dilbeek", "roosdaal", "pepingen", "sint-pieters-leeuw", "pajottegem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lennik?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lennik, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Lennik?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "roosdaal",
    title: "Bouwdroger huren Roosdaal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Roosdaal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Roosdaal",
    kicker: "Roosdaal · levering op uw werf",
    rit: { afstand: "circa 47 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Roosdaal voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Roosdaal",
      alineas: [
        "Vernast levert in Roosdaal en in omliggende plaatsen zoals Lennik, Liedekerke, Ninove. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Roosdaal",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Roosdaal, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Roosdaal",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["lennik", "liedekerke", "ninove", "ternat", "pajottegem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Roosdaal?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Roosdaal, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Roosdaal?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "halle",
    title: "Bouwdroger huren Halle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Halle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Halle",
    kicker: "Halle · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Halle voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Halle",
      alineas: [
        "Vernast levert in Halle en in omliggende plaatsen zoals Beersel, Sint-Pieters-Leeuw, Pepingen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Droogt u een appartement of een verdieping? Geef door of er een lift of vaste trap is en hoe breed de toegang is. De beschikbare ruimte bepaalt mee welke toestellen we kunnen plaatsen. Spreek bij een gedeeld gebouw vooraf af wie de deur opent en waar materiaal mag worden neergezet.",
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
      kop: "Levering en plaatsing in Halle",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Halle, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Halle",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["beersel", "sint-pieters-leeuw", "pepingen", "sint-genesius-rode"],
    faq: [
      {
        q: "Hoe regel ik een levering in Halle?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Halle, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Halle?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "londerzeel",
    title: "Bouwdroger huren Londerzeel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Londerzeel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Londerzeel",
    kicker: "Londerzeel · levering op uw werf",
    rit: { afstand: "circa 25 km", tijd: "ongeveer vijfentwintig minuten" },
    intro: [
      "Een bouwdroger nodig in Londerzeel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Londerzeel",
      alineas: [
        "Vernast levert in Londerzeel en in omliggende plaatsen zoals Kapelle-op-den-Bos, Merchtem, Meise. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Londerzeel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Londerzeel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Londerzeel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kapelle-op-den-bos", "merchtem", "meise", "puurs-sint-amands", "buggenhout"],
    faq: [
      {
        q: "Hoe regel ik een levering in Londerzeel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Londerzeel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Londerzeel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kapelle-op-den-bos",
    title: "Bouwdroger huren Kapelle-op-den-Bos, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kapelle-op-den-Bos? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kapelle-op-den-Bos",
    kicker: "Kapelle-op-den-Bos · levering op uw werf",
    rit: { afstand: "circa 25 km", tijd: "ongeveer vijfentwintig minuten" },
    intro: [
      "Een bouwdroger nodig in Kapelle-op-den-Bos voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kapelle-op-den-Bos",
      alineas: [
        "Vernast levert in Kapelle-op-den-Bos en in omliggende plaatsen zoals Londerzeel, Willebroek, Meise. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Kapelle-op-den-Bos",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kapelle-op-den-Bos, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kapelle-op-den-Bos",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["londerzeel", "willebroek", "meise", "grimbergen", "zemst"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kapelle-op-den-Bos?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kapelle-op-den-Bos, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Kapelle-op-den-Bos?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "merchtem",
    title: "Bouwdroger huren Merchtem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Merchtem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Merchtem",
    kicker: "Merchtem · levering op uw werf",
    rit: { afstand: "circa 32 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Merchtem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Merchtem",
      alineas: [
        "Vernast levert in Merchtem en in omliggende plaatsen zoals Asse, Londerzeel, Opwijk. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Merchtem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Merchtem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Merchtem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["asse", "londerzeel", "opwijk", "wemmel", "meise"],
    faq: [
      {
        q: "Hoe regel ik een levering in Merchtem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Merchtem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Merchtem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "opwijk",
    title: "Bouwdroger huren Opwijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Opwijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Opwijk",
    kicker: "Opwijk · levering op uw werf",
    rit: { afstand: "circa 35 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Opwijk voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Opwijk",
      alineas: [
        "Vernast levert in Opwijk en in omliggende plaatsen zoals Merchtem, Asse, Affligem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Opwijk",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Opwijk, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Opwijk",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["merchtem", "asse", "affligem", "lebbeke", "buggenhout"],
    faq: [
      {
        q: "Hoe regel ik een levering in Opwijk?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Opwijk, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Opwijk?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "affligem",
    title: "Bouwdroger huren Affligem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Affligem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Affligem",
    kicker: "Affligem · levering op uw werf",
    rit: { afstand: "circa 42 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Affligem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Affligem",
      alineas: [
        "Vernast levert in Affligem en in omliggende plaatsen zoals Opwijk, Ternat, Liedekerke. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Affligem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Affligem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Affligem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["opwijk", "ternat", "liedekerke", "aalst", "asse"],
    faq: [
      {
        q: "Hoe regel ik een levering in Affligem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Affligem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Affligem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pepingen",
    title: "Bouwdroger huren Pepingen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pepingen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pepingen",
    kicker: "Pepingen · levering op uw werf",
    rit: { afstand: "circa 50 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Pepingen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Pepingen",
      alineas: [
        "Vernast levert in Pepingen en in omliggende plaatsen zoals Lennik, Halle, Pajottegem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Pepingen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Pepingen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Pepingen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["lennik", "halle", "pajottegem", "sint-pieters-leeuw"],
    faq: [
      {
        q: "Hoe regel ik een levering in Pepingen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Pepingen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Pepingen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pajottegem",
    title: "Bouwdroger huren Pajottegem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pajottegem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pajottegem",
    kicker: "Pajottegem · levering op uw werf",
    rit: { afstand: "circa 57 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Pajottegem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Pajottegem",
      alineas: [
        "Vernast levert in Pajottegem en in omliggende plaatsen zoals Pepingen, Lennik, Roosdaal. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Pajottegem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Pajottegem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Pajottegem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["pepingen", "lennik", "roosdaal", "bever", "geraardsbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Pajottegem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Pajottegem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Pajottegem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bever",
    title: "Bouwdroger huren Bever, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bever? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bever",
    kicker: "Bever · levering op uw werf",
    rit: { afstand: "circa 60 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Bever voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bever",
      alineas: [
        "Vernast levert in Bever en in omliggende plaatsen zoals Pajottegem, Pepingen, Geraardsbergen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Bever",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bever, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bever",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["pajottegem", "pepingen", "geraardsbergen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bever?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bever, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bever?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "leuven",
    title: "Bouwdroger huren Leuven, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Leuven? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Leuven",
    kicker: "Leuven · levering op uw werf",
    rit: { afstand: "circa 50 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Leuven voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Leuven",
      alineas: [
        "Vernast levert in Leuven en in omliggende plaatsen zoals Herent, Oud-Heverlee, Bierbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Leuven",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Leuven, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Leuven",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["herent", "oud-heverlee", "bierbeek", "holsbeek", "bertem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Leuven?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Leuven, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Leuven?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "herent",
    title: "Bouwdroger huren Herent, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Herent? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Herent",
    kicker: "Herent · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Herent voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Herent",
      alineas: [
        "Vernast levert in Herent en in omliggende plaatsen zoals Leuven, Bertem, Kortenberg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Herent",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Herent, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Herent",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leuven", "bertem", "kortenberg", "haacht", "holsbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Herent?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Herent, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Herent?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bertem",
    title: "Bouwdroger huren Bertem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bertem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bertem",
    kicker: "Bertem · levering op uw werf",
    rit: { afstand: "circa 52 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Bertem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bertem",
      alineas: [
        "Vernast levert in Bertem en in omliggende plaatsen zoals Leuven, Herent, Tervuren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Bertem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bertem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bertem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leuven", "herent", "tervuren", "oud-heverlee", "kortenberg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bertem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bertem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bertem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oud-heverlee",
    title: "Bouwdroger huren Oud-Heverlee, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oud-Heverlee? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oud-Heverlee",
    kicker: "Oud-Heverlee · levering op uw werf",
    rit: { afstand: "circa 55 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Oud-Heverlee voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oud-Heverlee",
      alineas: [
        "Vernast levert in Oud-Heverlee en in omliggende plaatsen zoals Leuven, Bertem, Huldenberg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Oud-Heverlee",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oud-Heverlee, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oud-Heverlee",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leuven", "bertem", "huldenberg", "bierbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oud-Heverlee?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oud-Heverlee, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Oud-Heverlee?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "huldenberg",
    title: "Bouwdroger huren Huldenberg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Huldenberg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Huldenberg",
    kicker: "Huldenberg · levering op uw werf",
    rit: { afstand: "circa 57 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Huldenberg voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Huldenberg",
      alineas: [
        "Vernast levert in Huldenberg en in omliggende plaatsen zoals Oud-Heverlee, Overijse, Tervuren. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Huldenberg",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Huldenberg, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Huldenberg",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oud-heverlee", "overijse", "tervuren", "bierbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Huldenberg?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Huldenberg, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Huldenberg?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bierbeek",
    title: "Bouwdroger huren Bierbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bierbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bierbeek",
    kicker: "Bierbeek · levering op uw werf",
    rit: { afstand: "circa 57 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Bierbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bierbeek",
      alineas: [
        "Vernast levert in Bierbeek en in omliggende plaatsen zoals Leuven, Oud-Heverlee, Boutersem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Bierbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bierbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bierbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leuven", "oud-heverlee", "boutersem", "huldenberg", "lubbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bierbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bierbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bierbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "boutersem",
    title: "Bouwdroger huren Boutersem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Boutersem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Boutersem",
    kicker: "Boutersem · levering op uw werf",
    rit: { afstand: "circa 60 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Boutersem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Boutersem",
      alineas: [
        "Vernast levert in Boutersem en in omliggende plaatsen zoals Bierbeek, Lubbeek, Tienen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Boutersem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Boutersem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Boutersem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["bierbeek", "lubbeek", "tienen", "hoegaarden", "glabbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Boutersem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Boutersem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Boutersem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lubbeek",
    title: "Bouwdroger huren Lubbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lubbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lubbeek",
    kicker: "Lubbeek · levering op uw werf",
    rit: { afstand: "circa 55 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Lubbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Lubbeek",
      alineas: [
        "Vernast levert in Lubbeek en in omliggende plaatsen zoals Leuven, Holsbeek, Bierbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Lubbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Lubbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Lubbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leuven", "holsbeek", "bierbeek", "boutersem", "tielt-winge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Lubbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Lubbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Lubbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "boortmeerbeek",
    title: "Bouwdroger huren Boortmeerbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Boortmeerbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Boortmeerbeek",
    kicker: "Boortmeerbeek · levering op uw werf",
    rit: { afstand: "circa 37 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Boortmeerbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Boortmeerbeek",
      alineas: [
        "Vernast levert in Boortmeerbeek en in omliggende plaatsen zoals Haacht, Zemst, Keerbergen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Boortmeerbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Boortmeerbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Boortmeerbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["haacht", "zemst", "keerbergen", "kampenhout", "mechelen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Boortmeerbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Boortmeerbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Boortmeerbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "keerbergen",
    title: "Bouwdroger huren Keerbergen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Keerbergen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Keerbergen",
    kicker: "Keerbergen · levering op uw werf",
    rit: { afstand: "circa 35 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Keerbergen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Keerbergen",
      alineas: [
        "Vernast levert in Keerbergen en in omliggende plaatsen zoals Tremelo, Boortmeerbeek, Haacht. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Keerbergen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Keerbergen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Keerbergen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tremelo", "boortmeerbeek", "haacht", "putte", "begijnendijk"],
    faq: [
      {
        q: "Hoe regel ik een levering in Keerbergen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Keerbergen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Keerbergen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "begijnendijk",
    title: "Bouwdroger huren Begijnendijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Begijnendijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Begijnendijk",
    kicker: "Begijnendijk · levering op uw werf",
    rit: { afstand: "circa 35 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Begijnendijk voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Begijnendijk",
      alineas: [
        "Vernast levert in Begijnendijk en in omliggende plaatsen zoals Tremelo, Aarschot, Heist-op-den-Berg. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Begijnendijk",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Begijnendijk, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Begijnendijk",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tremelo", "aarschot", "heist-op-den-berg", "keerbergen", "rotselaar"],
    faq: [
      {
        q: "Hoe regel ik een levering in Begijnendijk?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Begijnendijk, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Begijnendijk?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tremelo",
    title: "Bouwdroger huren Tremelo, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tremelo? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tremelo",
    kicker: "Tremelo · levering op uw werf",
    rit: { afstand: "circa 38 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Tremelo voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tremelo",
      alineas: [
        "Vernast levert in Tremelo en in omliggende plaatsen zoals Keerbergen, Begijnendijk, Haacht. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Tremelo",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tremelo, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tremelo",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["keerbergen", "begijnendijk", "haacht", "rotselaar", "putte"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tremelo?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tremelo, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Tremelo?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "haacht",
    title: "Bouwdroger huren Haacht, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Haacht? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Haacht",
    kicker: "Haacht · levering op uw werf",
    rit: { afstand: "circa 40 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Haacht voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Haacht",
      alineas: [
        "Vernast levert in Haacht en in omliggende plaatsen zoals Boortmeerbeek, Keerbergen, Tremelo. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Haacht",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Haacht, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Haacht",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["boortmeerbeek", "keerbergen", "tremelo", "rotselaar", "kampenhout", "herent"],
    faq: [
      {
        q: "Hoe regel ik een levering in Haacht?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Haacht, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Haacht?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rotselaar",
    title: "Bouwdroger huren Rotselaar, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Rotselaar? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Rotselaar",
    kicker: "Rotselaar · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Rotselaar voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Rotselaar",
      alineas: [
        "Vernast levert in Rotselaar en in omliggende plaatsen zoals Haacht, Tremelo, Begijnendijk. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Rotselaar",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Rotselaar, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Rotselaar",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["haacht", "tremelo", "begijnendijk", "aarschot", "holsbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Rotselaar?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Rotselaar, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Rotselaar?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "holsbeek",
    title: "Bouwdroger huren Holsbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Holsbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Holsbeek",
    kicker: "Holsbeek · levering op uw werf",
    rit: { afstand: "circa 50 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Holsbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Holsbeek",
      alineas: [
        "Vernast levert in Holsbeek en in omliggende plaatsen zoals Leuven, Lubbeek, Rotselaar. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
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
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Holsbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Holsbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Holsbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["leuven", "lubbeek", "rotselaar", "herent", "tielt-winge", "aarschot"],
    faq: [
      {
        q: "Hoe regel ik een levering in Holsbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Holsbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Holsbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aarschot",
    title: "Bouwdroger huren Aarschot, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aarschot? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aarschot",
    kicker: "Aarschot · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Aarschot voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Aarschot",
      alineas: [
        "Vernast levert in Aarschot en in omliggende plaatsen zoals Rotselaar, Begijnendijk, Scherpenheuvel-Zichem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Aarschot",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Aarschot, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Aarschot",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["rotselaar", "begijnendijk", "scherpenheuvel-zichem", "tielt-winge", "holsbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Aarschot?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Aarschot, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Aarschot?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tielt-winge",
    title: "Bouwdroger huren Tielt-Winge, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tielt-Winge? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tielt-Winge",
    kicker: "Tielt-Winge · levering op uw werf",
    rit: { afstand: "circa 52 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Tielt-Winge voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tielt-Winge",
      alineas: [
        "Vernast levert in Tielt-Winge en in omliggende plaatsen zoals Aarschot, Holsbeek, Lubbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Tielt-Winge",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tielt-Winge, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tielt-Winge",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["aarschot", "holsbeek", "lubbeek", "bekkevoort", "glabbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tielt-Winge?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tielt-Winge, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Tielt-Winge?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "scherpenheuvel-zichem",
    title: "Bouwdroger huren Scherpenheuvel-Zichem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Scherpenheuvel-Zichem? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Scherpenheuvel-Zichem",
    kicker: "Scherpenheuvel-Zichem · levering op uw werf",
    rit: { afstand: "circa 52 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Scherpenheuvel-Zichem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Scherpenheuvel-Zichem",
      alineas: [
        "Vernast levert in Scherpenheuvel-Zichem en in omliggende plaatsen zoals Aarschot, Bekkevoort, Diest. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Voor een winkel, kantoor of bedrijfsruimte telt naast het volume ook het gebruik van het pand. Geef aan welke zones bereikbaar moeten blijven en wanneer er gewerkt wordt. Bij meerdere afgesloten ruimtes kan een verdeelde opstelling nodig zijn. Een geplande heropening bespreken we vooraf; de vochtmeting bepaalt of de afwerking kan starten.",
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
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Scherpenheuvel-Zichem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Scherpenheuvel-Zichem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Scherpenheuvel-Zichem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["aarschot", "bekkevoort", "diest", "laakdal", "tielt-winge"],
    faq: [
      {
        q: "Hoe regel ik een levering in Scherpenheuvel-Zichem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Scherpenheuvel-Zichem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Scherpenheuvel-Zichem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bekkevoort",
    title: "Bouwdroger huren Bekkevoort, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bekkevoort? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bekkevoort",
    kicker: "Bekkevoort · levering op uw werf",
    rit: { afstand: "circa 55 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Bekkevoort voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Bekkevoort",
      alineas: [
        "Vernast levert in Bekkevoort en in omliggende plaatsen zoals Scherpenheuvel-Zichem, Diest, Tielt-Winge. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Bekkevoort",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Bekkevoort, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Bekkevoort",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["scherpenheuvel-zichem", "diest", "tielt-winge", "glabbeek", "kortenaken"],
    faq: [
      {
        q: "Hoe regel ik een levering in Bekkevoort?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Bekkevoort, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Bekkevoort?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "diest",
    title: "Bouwdroger huren Diest, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Diest? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Diest",
    kicker: "Diest · levering op uw werf",
    rit: { afstand: "circa 58 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Diest voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Diest",
      alineas: [
        "Vernast levert in Diest en in omliggende plaatsen zoals Bekkevoort, Scherpenheuvel-Zichem, Kortenaken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Diest",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Diest, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Diest",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["bekkevoort", "scherpenheuvel-zichem", "kortenaken", "geetbets"],
    faq: [
      {
        q: "Hoe regel ik een levering in Diest?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Diest, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Diest?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "glabbeek",
    title: "Bouwdroger huren Glabbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Glabbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Glabbeek",
    kicker: "Glabbeek · levering op uw werf",
    rit: { afstand: "circa 58 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Glabbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Glabbeek",
      alineas: [
        "Vernast levert in Glabbeek en in omliggende plaatsen zoals Tielt-Winge, Bekkevoort, Kortenaken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Glabbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Glabbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Glabbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tielt-winge", "bekkevoort", "kortenaken", "boutersem", "tienen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Glabbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Glabbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Glabbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kortenaken",
    title: "Bouwdroger huren Kortenaken, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kortenaken? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kortenaken",
    kicker: "Kortenaken · levering op uw werf",
    rit: { afstand: "circa 62 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Kortenaken voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Kortenaken",
      alineas: [
        "Vernast levert in Kortenaken en in omliggende plaatsen zoals Glabbeek, Bekkevoort, Diest. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "teddh30",
        waarom: "**Voor bijverwarming op een koude werf.** Deze elektrische kachel vraagt een geschikte 400 V-aansluiting. Laat vooraf controleren of de beschikbare voeding past bij het aansluitvermogen."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Kortenaken",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Kortenaken, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Kortenaken",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["glabbeek", "bekkevoort", "diest", "geetbets", "zoutleeuw", "linter"],
    faq: [
      {
        q: "Hoe regel ik een levering in Kortenaken?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Kortenaken, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Kortenaken?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "geetbets",
    title: "Bouwdroger huren Geetbets, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Geetbets? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Geetbets",
    kicker: "Geetbets · levering op uw werf",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Geetbets voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Geetbets",
      alineas: [
        "Vernast levert in Geetbets en in omliggende plaatsen zoals Kortenaken, Zoutleeuw, Diest. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Geetbets",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Geetbets, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Geetbets",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["kortenaken", "zoutleeuw", "diest"],
    faq: [
      {
        q: "Hoe regel ik een levering in Geetbets?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Geetbets, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Geetbets?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tienen",
    title: "Bouwdroger huren Tienen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tienen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tienen",
    kicker: "Tienen · levering op uw werf",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Tienen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Tienen",
      alineas: [
        "Vernast levert in Tienen en in omliggende plaatsen zoals Boutersem, Hoegaarden, Linter. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Tienen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Tienen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Tienen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["boutersem", "hoegaarden", "linter", "glabbeek", "zoutleeuw"],
    faq: [
      {
        q: "Hoe regel ik een levering in Tienen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Tienen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Tienen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "linter",
    title: "Bouwdroger huren Linter, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Linter? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Linter",
    kicker: "Linter · levering op uw werf",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijfenvijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Linter voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Linter",
      alineas: [
        "Vernast levert in Linter en in omliggende plaatsen zoals Tienen, Zoutleeuw, Kortenaken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Linter",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Linter, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Linter",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tienen", "zoutleeuw", "kortenaken", "glabbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Linter?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Linter, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Linter?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zoutleeuw",
    title: "Bouwdroger huren Zoutleeuw, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zoutleeuw? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zoutleeuw",
    kicker: "Zoutleeuw · levering op uw werf",
    rit: { afstand: "circa 68 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Zoutleeuw voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Zoutleeuw",
      alineas: [
        "Vernast levert in Zoutleeuw en in omliggende plaatsen zoals Linter, Tienen, Kortenaken. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
        "Bij een natte kelder of lekkage begint het werk met de oorzaak: blijft er water binnenkomen, dan is drogen alleen geen blijvende oplossing. Laat eerst het lek of de waterinfiltratie aanpakken en verwijder aanwezig water. Daarna bekijken we welke materialen nat zijn en of het vocht ook onder een vloer of achter een wand zit.",
        "Nieuwe chape en pleisterwerk brengen vocht in het gebouw. Voor de keuze van een droogpakket zijn vooral het materiaal, de dikte, het volume en de temperatuur van belang. Geef ook door wanneer het materiaal is aangebracht. De droogopstelling en het startmoment moeten passen bij de voorschriften van uw aannemer of materiaalleverancier.",
        "**De droogtijd volgt uit de omstandigheden op uw werf.** Dikte en samenstelling van het materiaal, temperatuur en luchtvochtigheid spelen allemaal mee. Een droge bovenlaag betekent niet automatisch dat de volledige vloer of muur klaar is voor afwerking. Stem de controle van het restvocht af met uw vloerlegger of schilder."
      ]
    },
    toestellen: [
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
      },
      {
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Zoutleeuw",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Zoutleeuw, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Zoutleeuw",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["linter", "tienen", "kortenaken", "geetbets"],
    faq: [
      {
        q: "Hoe regel ik een levering in Zoutleeuw?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Zoutleeuw, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Zoutleeuw?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hoegaarden",
    title: "Bouwdroger huren Hoegaarden, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hoegaarden? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hoegaarden",
    kicker: "Hoegaarden · levering op uw werf",
    rit: { afstand: "circa 70 km", tijd: "ongeveer een uur" },
    intro: [
      "Een bouwdroger nodig in Hoegaarden voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Hoegaarden",
      alineas: [
        "Vernast levert in Hoegaarden en in omliggende plaatsen zoals Tienen, Boutersem, Landen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Hoegaarden",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Hoegaarden, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Hoegaarden",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["tienen", "boutersem", "landen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Hoegaarden?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Hoegaarden, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Hoegaarden?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "landen",
    title: "Bouwdroger huren Landen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Landen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Landen",
    kicker: "Landen · levering op uw werf",
    rit: { afstand: "circa 78 km", tijd: "ongeveer een uur en vijf minuten" },
    intro: [
      "Een bouwdroger nodig in Landen voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Landen",
      alineas: [
        "Vernast levert in Landen en in omliggende plaatsen zoals Hoegaarden, Zoutleeuw, Tienen. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Landen",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Landen, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Landen",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["hoegaarden", "zoutleeuw", "tienen"],
    faq: [
      {
        q: "Hoe regel ik een levering in Landen?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Landen, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Landen?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
