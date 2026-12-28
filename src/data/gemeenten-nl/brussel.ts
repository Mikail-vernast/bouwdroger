import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "brussel-stad",
    title: "Bouwdroger huren Brussel stad en de Vijfhoek, Drooggarantie",
    description:
      "Bouwdroger huren in Brussel stad en de Vijfhoek? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Brussel stad en de Vijfhoek",
    kicker: "Brussel · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Brussel stad, Laken, Haren of Neder-Over-Heembeek? Huur bij Vernast voor nieuwbouw, renovatie of het drogen na waterschade. **Uw droogpakket omvat levering, plaatsing en ophaling.** Bereken uw huurprijs online of bel ons voor advies. Geef bij uw aanvraag ook de verdieping en de toegang tot het gebouw door."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Brussel",
      alineas: [
        "Vernast levert in Brussel en in omliggende plaatsen zoals Sint-Joost-ten-Node, Schaarbeek, Sint-Gillis. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Brussel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Brussel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Brussel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-joost-ten-node", "schaarbeek", "sint-gillis", "sint-jans-molenbeek", "elsene"],
    faq: [
      {
        q: "Hoe regel ik een levering in Brussel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Brussel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Brussel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "schaarbeek",
    title: "Bouwdroger huren Schaarbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Schaarbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Schaarbeek",
    kicker: "Schaarbeek · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Schaarbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Schaarbeek",
      alineas: [
        "Vernast levert in Schaarbeek en in omliggende plaatsen zoals Brussel, Sint-Joost-ten-Node, Evere. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Schaarbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Schaarbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Schaarbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brussel-stad", "sint-joost-ten-node", "evere", "etterbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Schaarbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Schaarbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Schaarbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-joost-ten-node",
    title: "Bouwdroger huren Sint-Joost-ten-Node, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Joost-ten-Node? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Joost-ten-Node",
    kicker: "Sint-Joost-ten-Node · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Joost-ten-Node voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Joost-ten-Node",
      alineas: [
        "Vernast levert in Sint-Joost-ten-Node en in omliggende plaatsen zoals Brussel, Schaarbeek, Etterbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Sint-Joost-ten-Node",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Joost-ten-Node, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Joost-ten-Node",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brussel-stad", "schaarbeek", "etterbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Joost-ten-Node?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Joost-ten-Node, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Joost-ten-Node?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-gillis",
    title: "Bouwdroger huren Sint-Gillis, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Gillis? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Gillis",
    kicker: "Sint-Gillis · levering op uw werf",
    rit: { afstand: "circa 47 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Gillis voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Gillis",
      alineas: [
        "Vernast levert in Sint-Gillis en in omliggende plaatsen zoals Brussel, Elsene, Vorst. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Sint-Gillis",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Gillis, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Gillis",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["brussel-stad", "elsene", "vorst", "anderlecht"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Gillis?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Gillis, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Gillis?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "elsene",
    title: "Bouwdroger huren Elsene, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Elsene? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Elsene",
    kicker: "Elsene · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Elsene voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Elsene",
      alineas: [
        "Vernast levert in Elsene en in omliggende plaatsen zoals Sint-Gillis, Brussel, Etterbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Elsene",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Elsene, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Elsene",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-gillis", "brussel-stad", "etterbeek", "watermaal-bosvoorde", "ukkel"],
    faq: [
      {
        q: "Hoe regel ik een levering in Elsene?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Elsene, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Elsene?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "etterbeek",
    title: "Bouwdroger huren Etterbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Etterbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Etterbeek",
    kicker: "Etterbeek · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Etterbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Etterbeek",
      alineas: [
        "Vernast levert in Etterbeek en in omliggende plaatsen zoals Elsene, Brussel, Schaarbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Etterbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Etterbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Etterbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["elsene", "brussel-stad", "schaarbeek", "oudergem", "sint-lambrechts-woluwe"],
    faq: [
      {
        q: "Hoe regel ik een levering in Etterbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Etterbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Etterbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "anderlecht",
    title: "Bouwdroger huren Anderlecht, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Anderlecht? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Anderlecht",
    kicker: "Anderlecht · levering op uw werf",
    rit: { afstand: "circa 45 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Anderlecht voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Anderlecht",
      alineas: [
        "Vernast levert in Anderlecht en in omliggende plaatsen zoals Sint-Jans-Molenbeek, Sint-Gillis, Vorst. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Anderlecht",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Anderlecht, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Anderlecht",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-jans-molenbeek", "sint-gillis", "vorst", "koekelberg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Anderlecht?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Anderlecht, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Anderlecht?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-jans-molenbeek",
    title: "Bouwdroger huren Sint-Jans-Molenbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Jans-Molenbeek? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Jans-Molenbeek",
    kicker: "Sint-Jans-Molenbeek · levering op uw werf",
    rit: { afstand: "circa 44 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Jans-Molenbeek voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Jans-Molenbeek",
      alineas: [
        "Vernast levert in Sint-Jans-Molenbeek en in omliggende plaatsen zoals Anderlecht, Koekelberg, Brussel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Sint-Jans-Molenbeek",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Jans-Molenbeek, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Jans-Molenbeek",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["anderlecht", "koekelberg", "brussel-stad", "jette", "sint-agatha-berchem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Jans-Molenbeek?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Jans-Molenbeek, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Jans-Molenbeek?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "koekelberg",
    title: "Bouwdroger huren Koekelberg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Koekelberg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Koekelberg",
    kicker: "Koekelberg · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Koekelberg voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Koekelberg",
      alineas: [
        "Vernast levert in Koekelberg en in omliggende plaatsen zoals Sint-Jans-Molenbeek, Ganshoren, Jette. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk350",
        waarom: "**Voor grotere ruimtes of meerdere droogzones.** De benodigde capaciteit hangt af van het volume en het natte materiaal. De indeling van uw werf bepaalt waar de toestellen komen te staan."
      },
      {
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Koekelberg",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Koekelberg, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Koekelberg",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-jans-molenbeek", "ganshoren", "jette", "anderlecht"],
    faq: [
      {
        q: "Hoe regel ik een levering in Koekelberg?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Koekelberg, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Koekelberg?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ganshoren",
    title: "Bouwdroger huren Ganshoren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ganshoren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ganshoren",
    kicker: "Ganshoren · levering op uw werf",
    rit: { afstand: "circa 42 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Ganshoren voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ganshoren",
      alineas: [
        "Vernast levert in Ganshoren en in omliggende plaatsen zoals Koekelberg, Jette, Sint-Agatha-Berchem. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ganshoren",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ganshoren, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ganshoren",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["koekelberg", "jette", "sint-agatha-berchem", "sint-jans-molenbeek"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ganshoren?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ganshoren, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Ganshoren?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jette",
    title: "Bouwdroger huren Jette, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Jette? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Jette",
    kicker: "Jette · levering op uw werf",
    rit: { afstand: "circa 41 km", tijd: "ongeveer vijfendertig minuten" },
    intro: [
      "Een bouwdroger nodig in Jette voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Jette",
      alineas: [
        "Vernast levert in Jette en in omliggende plaatsen zoals Ganshoren, Koekelberg, Sint-Jans-Molenbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Jette",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Jette, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Jette",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ganshoren", "koekelberg", "sint-jans-molenbeek", "brussel-stad"],
    faq: [
      {
        q: "Hoe regel ik een levering in Jette?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Jette, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Jette?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-agatha-berchem",
    title: "Bouwdroger huren Sint-Agatha-Berchem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Agatha-Berchem? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Agatha-Berchem",
    kicker: "Sint-Agatha-Berchem · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Agatha-Berchem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Agatha-Berchem",
      alineas: [
        "Vernast levert in Sint-Agatha-Berchem en in omliggende plaatsen zoals Ganshoren, Jette, Sint-Jans-Molenbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Sint-Agatha-Berchem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Agatha-Berchem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Agatha-Berchem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["ganshoren", "jette", "sint-jans-molenbeek", "koekelberg"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Agatha-Berchem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Agatha-Berchem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Agatha-Berchem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vorst",
    title: "Bouwdroger huren Vorst, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vorst? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vorst",
    kicker: "Vorst · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Vorst voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Vorst",
      alineas: [
        "Vernast levert in Vorst en in omliggende plaatsen zoals Sint-Gillis, Ukkel, Anderlecht. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk650",
        waarom: "**Voor grotere volumes en een hoge vochtbelasting.** Bekijk de technische fiche en laat de opstelling afstemmen op de ruimtes die werkelijk gedroogd moeten worden."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Vorst",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Vorst, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Vorst",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-gillis", "ukkel", "anderlecht", "watermaal-bosvoorde"],
    faq: [
      {
        q: "Hoe regel ik een levering in Vorst?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Vorst, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Vorst?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ukkel",
    title: "Bouwdroger huren Ukkel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ukkel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ukkel",
    kicker: "Ukkel · levering op uw werf",
    rit: { afstand: "circa 50 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Ukkel voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Ukkel",
      alineas: [
        "Vernast levert in Ukkel en in omliggende plaatsen zoals Vorst, Watermaal-Bosvoorde, Elsene. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Ukkel",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Ukkel, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Ukkel",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["vorst", "watermaal-bosvoorde", "elsene", "sint-gillis"],
    faq: [
      {
        q: "Hoe regel ik een levering in Ukkel?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Ukkel, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Ukkel?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "watermaal-bosvoorde",
    title: "Bouwdroger huren Watermaal-Bosvoorde, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Watermaal-Bosvoorde? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Watermaal-Bosvoorde",
    kicker: "Watermaal-Bosvoorde · levering op uw werf",
    rit: { afstand: "circa 52 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Een bouwdroger nodig in Watermaal-Bosvoorde voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Watermaal-Bosvoorde",
      alineas: [
        "Vernast levert in Watermaal-Bosvoorde en in omliggende plaatsen zoals Oudergem, Ukkel, Elsene. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Watermaal-Bosvoorde",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Watermaal-Bosvoorde, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Watermaal-Bosvoorde",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["oudergem", "ukkel", "elsene", "vorst"],
    faq: [
      {
        q: "Hoe regel ik een levering in Watermaal-Bosvoorde?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Watermaal-Bosvoorde, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Watermaal-Bosvoorde?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oudergem",
    title: "Bouwdroger huren Oudergem, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oudergem? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oudergem",
    kicker: "Oudergem · levering op uw werf",
    rit: { afstand: "circa 52 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Oudergem voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Oudergem",
      alineas: [
        "Vernast levert in Oudergem en in omliggende plaatsen zoals Watermaal-Bosvoorde, Etterbeek, Sint-Pieters-Woluwe. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "ttk170",
        waarom: "**Voor een afzonderlijke kamer of een kleinere droogzone.** Bespreek de afmetingen, temperatuur en hoeveelheid vocht om te bepalen of dit toestel voldoende capaciteit heeft."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Oudergem",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Oudergem, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Oudergem",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["watermaal-bosvoorde", "etterbeek", "sint-pieters-woluwe", "elsene"],
    faq: [
      {
        q: "Hoe regel ik een levering in Oudergem?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Oudergem, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Oudergem?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-pieters-woluwe",
    title: "Bouwdroger huren Sint-Pieters-Woluwe, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Pieters-Woluwe? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Pieters-Woluwe",
    kicker: "Sint-Pieters-Woluwe · levering op uw werf",
    rit: { afstand: "circa 50 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Pieters-Woluwe voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Pieters-Woluwe",
      alineas: [
        "Vernast levert in Sint-Pieters-Woluwe en in omliggende plaatsen zoals Sint-Lambrechts-Woluwe, Oudergem, Etterbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Sint-Pieters-Woluwe",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Pieters-Woluwe, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Pieters-Woluwe",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-lambrechts-woluwe", "oudergem", "etterbeek", "watermaal-bosvoorde"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Pieters-Woluwe?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Pieters-Woluwe, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Pieters-Woluwe?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-lambrechts-woluwe",
    title: "Bouwdroger huren Sint-Lambrechts-Woluwe, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Lambrechts-Woluwe? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Lambrechts-Woluwe",
    kicker: "Sint-Lambrechts-Woluwe · levering op uw werf",
    rit: { afstand: "circa 48 km", tijd: "ongeveer vijfenveertig minuten" },
    intro: [
      "Een bouwdroger nodig in Sint-Lambrechts-Woluwe voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Sint-Lambrechts-Woluwe",
      alineas: [
        "Vernast levert in Sint-Lambrechts-Woluwe en in omliggende plaatsen zoals Sint-Pieters-Woluwe, Evere, Etterbeek. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
      kop: "Levering en plaatsing in Sint-Lambrechts-Woluwe",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Sint-Lambrechts-Woluwe, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Sint-Lambrechts-Woluwe",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["sint-pieters-woluwe", "evere", "etterbeek", "schaarbeek", "oudergem"],
    faq: [
      {
        q: "Hoe regel ik een levering in Sint-Lambrechts-Woluwe?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Sint-Lambrechts-Woluwe, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Sint-Lambrechts-Woluwe?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "evere",
    title: "Bouwdroger huren Evere, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Evere? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Evere",
    kicker: "Evere · levering op uw werf",
    rit: { afstand: "circa 43 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Een bouwdroger nodig in Evere voor nieuwbouw, renovatie of waterschade? Bij Vernast huurt u bouwdrogers voor het drogen van chape, pleisterwerk en natte ruimtes. **Levering, plaatsing en ophaling zijn inbegrepen bij uw droogpakket.** Bereken uw huurprijs online of bel ons voor hulp bij het kiezen van de juiste toestellen."
    ],
    bouw: {
      kop: "Bouwdroging voor uw project in Evere",
      alineas: [
        "Vernast levert in Evere en in omliggende plaatsen zoals Schaarbeek, Sint-Lambrechts-Woluwe, Brussel. Vermeld bij uw aanvraag het volledige werfadres en wie ons ter plaatse kan ontvangen. Zo kunnen we de levering en plaatsing vooraf afspreken.",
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
        key: "revolution",
        waarom: "**Voor een droogopstelling na waterschade.** Bespreek eerst waar het vocht zit en hoe de constructie is opgebouwd. Voor vocht onder een vloer of achter een wand kan een aangepaste aanpak nodig zijn."
      },
      {
        key: "ttv4500",
        waarom: "**Voor luchtcirculatie naast de bouwdroger.** Een ventilator helpt de lucht langs vochtige oppervlakken te bewegen. Hij voert zelf geen vocht uit de ruimte af en vervangt de ontvochtiger niet."
      }
    ],
    levering: {
      kop: "Levering en plaatsing in Evere",
      alinea: "**Bij uw droogpakket zijn levering, plaatsing en ophaling inbegrepen.** Geef het adres in Evere, uw gewenste startdatum en de bereikbaarheid door. Meld een verdieping zonder vaste trap, een smalle doorgang of beperkte parkeerruimte vooraf. De technieker plaatst de toestellen en legt uit hoe u de opstelling gebruikt en de condensafvoer controleert. De afgesproken levering vindt u terug in uw reservatie."
    },
    afhalen: {
      kop: "Zelf afhalen vanuit Evere",
      alinea: "U kunt een los toestel op afspraak afhalen bij Vernast, Boomsesteenweg 12, unit 11 in Aartselaar. **Reserveer vooraf**, zodat het juiste toestel klaarstaat. Bekijk de afhaaltarieven en houd rekening met zowel de heenrit als het terugbrengen. Controleer afmetingen en gewicht en volg de transportinstructies. Twijfelt u over de opstelling of hebt u meerdere toestellen nodig, bespreek dan een droogpakket met plaatsing."
    },
    buren: ["schaarbeek", "sint-lambrechts-woluwe", "brussel-stad"],
    faq: [
      {
        q: "Hoe regel ik een levering in Evere?",
        a: "Bereken uw droogpakket online of neem contact op met uw adres in Evere, de afmetingen van de ruimte en de gewenste startdatum. Geef ook de verdieping en de beschikbare stroom door. We stemmen het levermoment en de toegang tot de werf met u af."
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
        q: "Kan ik zelf afhalen voor een werf in Evere?",
        a: "Afhalen kan op afspraak bij ons magazijn in Aartselaar, Boomsesteenweg 12, unit 11. Reserveer uw toestel vooraf en controleer of het in uw voertuig past. Volg de transportinstructies voor het gekozen toestel. Bij een droogpakket met levering verzorgen wij de plaatsing en de ophaling."
      }
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
