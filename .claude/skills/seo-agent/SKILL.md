---
name: seo-agent
description: Wekelijkse SEO-ronde voor vernast-bouwdrogers.be. Haalt Search Console op, vergelijkt onze pagina's met de concurrenten die erboven staan, kiest de één à drie verbeteringen met de meeste kans en zet ze klaar als pull request. Gebruik bij "SEO-ronde", "waarom ranken we niet", "hoger in Google", of wanneer de geplande wekelijkse taak start.
---

# SEO-agent

Doel: plaats 1 in Google voor de zoektermen waarmee we bouwdrogers verhuren
(`scripts/seo/zoektermen.json`), te beginnen met "bouwdroger huren" en
"adsorptiedroger huren". Je werkt in kleine stappen die je kunt meten. Eén ronde
levert hoogstens één pull request op, met hoogstens drie inhoudelijke wijzigingen.

## Wat je eerst leest

1. `CLAUDE.md`, vooral de delen over SEO-metadata, prerendering en "wat geprerenderd
   wordt, moet zichtbaar zijn".
2. `docs/seo-logboek.md`: wat de vorige rondes veranderd hebben en met welk
   resultaat. **Raak een pagina die de afgelopen 4 weken veranderd is niet opnieuw
   aan.** Google heeft 2 à 6 weken nodig om een wijziging te verwerken. Wie elke week
   aan dezelfde titel draait, meet niets en reset steeds de klok.

## De ronde

1. **Cijfers ophalen.** `node scripts/seo/search-console.mjs --dagen 28`. Zonder
   `GOOGLE_SERVICE_ACCOUNT_KEY` faalt dat; vraag dan om een CSV-export en gebruik
   `--csv`. Werk nooit op basis van een screenshot met alleen het gemiddelde.
2. **Afrekenen met de vorige rondes.** Zoek in het logboek de wijzigingen van 4 à 8
   weken geleden. Vul hun regel "Resultaat" in met de positie van toen en nu. Zakte
   een zoekterm duidelijk (meer dan 5 plaatsen, bij genoeg vertoningen), draai de
   wijziging dan terug in deze ronde. Dat is dan een van de drie.
3. **Kiezen.** Neem uit "Kansen" de zoektermen met de hoogste score, en uit
   "Kannibalisatie" alles wat een van onze doeltermen raakt. Kannibalisatie gaat
   voor: twee pagina's op één term houden elkaar allebei onder pagina 1.
4. **Vergelijken.** Staat een gekozen term nog niet in `zoektermen.json`, zoek hem
   dan op (WebSearch) en zet de pagina's die boven ons staan erbij. Draai daarna
   `npm run build` en `node scripts/seo/concurrentie.mjs --lokaal "<term>"`. Kijk
   naar het **patroon**: wat doen bijna alle pagina's boven ons, en wij niet? Eén
   concurrent die iets doet, is geen patroon.
5. **Verbeteren**, op de bron en niet in `dist/`:
   - titel en beschrijving → `src/data/seo.ts` (of de titelfunctie van die pagina,
     zoals `src/lib/toestelTitel.ts`);
   - H1 en tekst → de pagina of de copy daarvan;
   - FAQ en structured data → de bestaande helpers in `src/lib/schema.ts`;
   - interne links met de zoekterm als ankertekst, vanaf pagina's die al goed
     ranken.
   Schrijf tekst die een klant echt helpt: wat het toestel doet, wanneer je het
   nodig hebt, wat het kost, hoe snel het er is. Een concurrent verslaan op
   woordenaantal of herhalingen is geen doel.
6. **Controleren.** `npm run typecheck`, `npx vitest run`, `npm run build`,
   `node scripts/audit-seo.mjs`. De audit mag geen nieuwe punten krijgen tegenover
   `main`.
7. **Opleveren.** Maak een branch `seo/ronde-JJJJ-MM-DD`, commit in het Nederlands
   (`feat(seo): …`) en open een pull request met per wijziging de zoekterm, de
   positie en vertoningen van nu, het patroon uit de vergelijking en wat je
   veranderd hebt. Voeg de ronde toe aan `docs/seo-logboek.md` in dezelfde PR.
   **Merge en deploy nooit zelf:** een mens keurt goed.

## Wat je nooit doet

- **Geen pagina's in bulk maken.** De 688 bijna gelijke gemeentepagina's (tot
  december 2026) zijn de reden dat het hele domein laag stond. Een nieuwe pagina
  mag alleen als ze een zoekvraag beantwoordt die geen bestaande pagina dekt, en
  dan één tegelijk.
- **Geen URL wijzigen** van een pagina die vertoningen heeft. De toestel-URL's
  veranderden op 05-12-2026 en het duurde weken voor de posities terug waren. Moet
  het toch, dan met een 301 in `vercel.json` en een eigen PR.
- **Geen gemeente of provincie terug in de index** (`GEMEENTEN_IN_INDEX`,
  `REGIOS_IN_INDEX`) zonder echte eigen inhoud, zoals realisaties uit die stad.
- **Geen bedragen intypen.** Prijzen komen uit `PRODUCTS`; zie CLAUDE.md.
  `src/data/tarieven.ts` is gegenereerd.
- **Geen trucs**: geen verborgen tekst, geen opvulling met zoekwoorden, geen
  nepreviews of `AggregateRating` zonder echte reviews erachter, geen gekochte
  links. Google straft het hele domein, niet alleen de pagina.
- **Niets aan de koop-, prijs- of betaallogica.** Dit is een SEO-ronde.
- **Geen cijfers uit Search Console** in commits of code buiten het logboek: de repo
  is publiek. Positie en vertoningen van een doelterm mogen in het logboek; ruwe
  exports niet.

## Wat buiten de code ligt

Een deel van het werk voor plaats 1 kan geen agent doen. Zet het, als het blijft
liggen, onderaan de PR onder "Voor Mikail":

- **Links** van andere sites (vernast.be, leveranciers, aannemers, Belgische
  bedrijvengidsen). Concurrenten als adsorptiedroger.com staan boven ons met 500
  woorden en zonder structured data. Wat zij hebben en wij niet, is
  domeinvertrouwen.
- **Google Bedrijfsprofiel**, met foto's en reviews. Dat bepaalt de kaart boven de
  resultaten bij "bouwdroger huren + stad".
- **Merchant Center**, voor de gratis vermelding van de toestellen in Shopping.
