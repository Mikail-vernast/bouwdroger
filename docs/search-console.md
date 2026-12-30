# Vernast in Google Search Console

## Geef Codex de cijfers via Google Drive

1. Open [Prestaties voor vernast-bouwdrogers.be](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Avernast-bouwdrogers.be) met je Google-account voor deze website.
2. Selecteer de periode en laat het zoektype op **Web** staan. Controleer of **Gemiddelde positie** boven de grafiek en **Zoekopdrachten** eronder zichtbaar zijn. Vink alle vier de cijfers aan.
3. Kies op ditzelfde scherm rechtsboven **Exporteren → Google Spreadsheets**. De knop **Rapport openen** onder de grafiek leidt naar een apart [rapport over generatieve AI](https://support.google.com/webmasters/answer/16984139?hl=nl). Open de geëxporteerde spreadsheet en plak de link in Codex. Gebruik de Drive die aan Codex is gekoppeld en houd het bestand privé.
4. Gebruik je een ander Google-account voor Search Console? Kies **Exporteren → Excel** en sleep het bestand in de chat.

Een export is een momentopname. Google toont [maximaal 1.000 voorbeeldrijen per tabel](https://support.google.com/webmasters/answer/12919797?hl=nl). Zet de bestanden buiten de map met websitecode. Een wachtwoord, verificatiecode of toegang als eigenaar is overbodig.

## Onderzoek een mogelijke daling

- Kies in **Prestaties** het pijltje bij de datum en vervolgens **Vergelijken**. Vergelijk 28 volledige dagen met de vorige 28 dagen. Houd beide periodes even lang en laat voorlopige dagen weg. [Google legt de filters en vergelijkingen uit](https://support.google.com/webmasters/answer/17011165?hl=nl).
- Exporteer eerst zonder paginafilter. Klik daarna in **Pagina’s** op een belangrijke URL en open **Zoekopdrachten**. Zo kun je zien welke zoektermen bij die pagina horen. Begin met Gent, Hasselt en de gids over stroomverbruik.
- Open [Indexeren → Pagina’s](https://search.google.com/search-console/index?resource_id=sc-domain%3Avernast-bouwdrogers.be). Open de reden waarbij Google een andere canonieke pagina heeft gekozen. Exporteer de voorbeelden. Controleer bij de belangrijkste URL’s via **URL-inspectie** ook welke URL Google koos.

## Volg ‘bouwdroger huren’ afzonderlijk

1. Open in het gewone prestatierapport **Filter toevoegen → Zoekopdracht**. Kies de exacte zoekopdracht `bouwdroger huren`. Filter voor de Belgische markt ook op België.
2. Kies **Pagina’s**. Zo zie je welke URL Google voor die precieze zoekvraag toont. Vergelijk over twee periodes de klikken, vertoningen, CTR en gemiddelde positie. Een gemiddelde van alle termen samen is hiervoor ongeschikt.
3. Herhaal voor `bouwdrogers huren`, `bouwdroger verhuur`, `bouwdroger huren prijs` en `bouwdroger huren per week`. Noteer wanneer dezelfde zoekvraag tussen twee pagina’s wisselt. Controleer ook de aanvragen en boekingen per landingspagina.

| Zoekvraag | Beoogde pagina | Wat de bezoeker er kan doen |
| --- | --- | --- |
| bouwdroger huren, bouwdrogers huren, bouwdroger verhuur | [Homepage](https://vernast-bouwdrogers.be/) | Kiezen tussen een los toestel en een droogpakket |
| bouwdroger huren prijs, bouwdroger huren per week | [Prijzen](https://vernast-bouwdrogers.be/prijzen) | Vergelijken wat één, twee of vier weken huur kost |
| welke bouwdroger heb ik nodig | [Machines](https://vernast-bouwdrogers.be/machines) | Capaciteit en specificaties vergelijken |
| bouwdroger huren in een bepaalde gemeente | De pagina voor die gemeente | Transportkosten en plaatselijke afspraken controleren |

Na publicatie blijft [sitemap.xml](https://vernast-bouwdrogers.be/sitemap.xml) het adres van de sitemapindex. Controleer in Search Console de verwerking van `sitemap-verhuur.xml` en `sitemap-regios.xml`. De twaalf Nederlandstalige stadspagina’s staan apart in `sitemap-steden.xml`. De overige Nederlandstalige gemeentepagina’s staan in `sitemap-gemeenten-nl.xml`. Frans en Engels hebben elk hun eigen gemeentebestand.

Vergelijk de indexering van de twaalf steden met de andere gemeenten. Gebruik het prestatierapport met de filter **Pagina → Aangepast (regex)** om de Nederlandstalige steden samen te volgen.

```text
^https://vernast-bouwdrogers\.be/bouwdroger-huren-(gent|hasselt|antwerpen-stad|brussel-stad|brugge|leuven|mechelen|aalst|kortrijk|oostende|sint-niklaas|turnhout)$
```

Houd dezelfde periode, hetzelfde land en hetzelfde zoektype aan. Meet aanvragen en boekingen op basis van de eerste landingspagina. Klikken vanuit generatieve AI vallen bij gelijke instellingen ook in het [gewone zoekrapport](https://support.google.com/webmasters/answer/16984139?hl=nl).

Voeg lokale pagina’s alleen samen als ze dezelfde klantvraag beantwoorden en er een passende vervangende pagina is. Controleer vooraf reguliere zoekklikken, aanvragen, externe links en welke URL Google koos. Verwerk bij een samenvoeging de lokale details op de doelpagina, stel een permanente omleiding in en werk interne links, taalverwijzingen en sitemaps bij.

## Geef de exports door

Je kunt deze opdracht bij je bestanden plakken.

> Vergelijk de twee periodes voor Vernast. Toon per belangrijke pagina en zoekopdracht het verschil in klikken, vertoningen, CTR en gemiddelde positie. Scheid merknaam en andere zoekopdrachten. Geef aan wat de cijfers bewijzen en welke drie aanpassingen eerst zinvol zijn.

## Opnieuw meten na publicatie

Noteer de publicatiedatum. Controleer in URL-inspectie wanneer Google de gewijzigde pagina’s opnieuw heeft gecrawld. Vergelijk na 28 volledige dagen de prestaties per pagina met die van vóór de wijzigingen. Bekijk ook hoeveel aanvragen of boekingen er binnenkwamen. Houd rekening met feestdagen en seizoen.

## Optioneel rechtstreeks vanuit Codex

[GSC Wizard](https://www.gscwizard.com/docs/ai-assistants/codex.html) is een externe dienst met een proefperiode of abonnement. Gebruik deze optie alleen als je die dienst toegang wilt geven. Voor een export via Drive heb je dit niet nodig.

1. Koppel in GSC Wizard alleen de gewenste website via Google. Controleer vooraf de toegang en de kosten.
2. Voer op je Mac in Terminal de volgende opdrachten uit en rond de aanmelding in de browser af.

   ```sh
   codex mcp add gsc-wizard --url https://mcp.gscwizard.com/mcp
   codex mcp login gsc-wizard
   ```

3. Herstart Codex en vraag welke Search Console-sites de koppeling kan lezen. Controleer of `sc-domain:vernast-bouwdrogers.be` in de lijst staat.
