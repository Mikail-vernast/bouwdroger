# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

De repo is Nederlandstalig: commentaar, tests, commits en documentatie staan in het
Nederlands. Houd dat aan.

## Commando's

```sh
npm run dev          # Vite dev-server op :8080 — api/ draait hier NIET mee
npm run dev:api      # laadt .env.local en start `vercel dev` (:3000) — mét api/
npm run typecheck    # tsc --noEmit -p tsconfig.app.json (dekt src/ én api/)
npm run lint         # ESLint
npm test             # Vitest eenmalig
npm run test:watch   # Vitest watch
npm run build        # typecheck → fetch-tarieven → vite-react-ssg build → SEO-bestanden
```

Eén testbestand of één test:

```sh
npx vitest run src/test/betaalsplitsing.test.ts
npx vitest run -t "saldo"
```

`npm run build` doet meer dan bouwen: hij draait eerst `typecheck` en haalt daarna de
tarieven op bij Vernast. Een typefout breekt dus de deploy, niet pas de site.

## Architectuur

### Deze repo heeft geen database

Bewuste keuze sinds de Lovable-database eruit ging. Alles wat opgeslagen moet worden gaat
naar het **Vernast V2.0-portaal** (een apart Supabase-project), via de edge function
`bouwdroger-order-webhook` achter een gedeeld secret. Zie `src/lib/vernastSync.ts`.

Uit `VERNAST_WEBHOOK_URL` worden de zusterfuncties afgeleid door het laatste padsegment te
vervangen — beschikbaarheid, tarieven, contact. Daarom is er maar één URL-variabele.

Gevolg: het secret mag nooit in de browserbundel. Elke route in `api/` die met Vernast
praat bestaat vooral om dat secret server-side te houden.

### Prerendering

`vite-react-ssg` schrijft elke route bij de build weg als volledige HTML — nodig omdat
AI-antwoordmachines geen JavaScript uitvoeren. Daarom staan de routes in `src/App.tsx` als
**data-array** (`RouteRecord[]`), niet als `<Routes>`-JSX. Dynamische routes leveren hun
varianten via `getStaticPaths`. Nieuwe pagina toevoegen = daar een entry bij, lazy geladen.

Die `getStaticPaths`-functies draaien **alleen bij de build** en halen hun data daarom met
een dynamische `import()` op. Zet je die import bovenaan `src/App.tsx`, dan belandt hij in
de entry-chunk — en die laadt elke bezoeker op elke pagina. `src/data/tarieven.ts` alleen
al is 173 kB.

### Wat geprerenderd wordt, moet zichtbaar zijn

Een animatie met een begintoestand wordt méé geprerenderd. Een framer-motion-element met
`initial={{ opacity: 0 }}` leverde letterlijk `style="opacity:0"` op in
`dist/<route>/index.html` — op /machines negentien blokken. Wie geen JavaScript uitvoert,
en dat zijn precies de AI-antwoordmachines waarvoor we prerenderen, kreeg onzichtbare
inhoud.

Daarom draaien de scroll-animaties nu op `src/components/Reveal.tsx`: de HTML bevat géén
begintoestand, en het component verbergt pas ná mount wat op dat moment nog buiten het
scherm staat. Nieuwe binnenkomers horen daar bij, niet in een animatiebibliotheek. Om
dezelfde reden staat de route-overgang in `src/Layout.tsx` op CSS.

### Fonts hangen aan de schil, niet aan index.html

`index.html` is de schil van élke route, dus daar hoort geen `<link rel="preload">` voor
een font in dat maar de helft van de site gebruikt. `src/components/FontPreload.tsx` doet
het per schil: `Navbar` haalt Inter vooruit, `V3Header` Plus Jakarta Sans en DM Sans.

Zet daarom nooit een `font-family` op `h1, h2, h3` in `src/index.css`. Elke schil zet zijn
font op zijn eigen root en de koppen erven dat; een globale koppenregel breekt door die
schil heen. Drie `<h2>`'s in de v3-footer waren genoeg om élke pagina 47 kB Inter te laten
ophalen.

### Twee schillen op één site

De homepage en de verhuurfunnel (`/verhuur/*`) draaien op de v3-vormtaal uit de Claude
Design-handoff: `src/components/home-v3/` (`V3Header`/`V3Footer`) en
`src/components/verhuur/` (`VHeader`/`VFooter`), met eigen CSS in `src/styles/`. De
inhoudspagina's (`/levering`, `/machines`, `/prijzen`, `/contact`, …) hangen nog aan de
oudere `Navbar` met shadcn/ui. Ze zijn uit elkaar gegroeid maar bestaan bewust naast
elkaar; nieuw conversiewerk hoort in de verhuurfunnel.

De **footer is wel één component voor de hele site**: `V3Footer`, met zijn opmaak in
`src/styles/site-footer.css` — ongescoped, met fallbacks voor `--red`, `--wrap` en `--fb`,
zodat hij in elke schil hetzelfde oogt. Die opmaak stond eerder in elf paginastylesheets
overgeschreven (`.v3 footer.site`, `.lv-page footer.site`, …); /levering miste daardoor de
`h2`-regel en de shadcn-pagina's droegen nog de oude `Footer`. Kopieer die regels niet
terug naar een paginastylesheet.

Daardoor zijn er ook twee wegen naar een bestelling: `/verhuur/boeking` → `api/checkout.ts`
(Stripe) en `/verhuur/afhalen` → `api/afhaal-checkout.ts`, tegenover de oudere
`/booking`- en `/afhalen`-pagina's die via `api/order.ts` gaan (order zonder online
betaling). Verander je iets aan de prijs- of orderlogica, controleer dan beide.

### Machines huren is een webshop: afhalen of leveren

`/verhuur/machines` (tot 12-2026 `/verhuur/afhalen`, dat permanent doorverwijst) is de
catalogus: alles zichtbaar, niets te beslissen; een klik op een kaart opent de
productinfo (`ProductInfo`). `/verhuur/machines/winkelwagen` toont toestellen, huurperiode
en huurprijs, met "Verder boeken" en "Verder winkelen". Pas daar begint de funnel:
`/verhuur/machines/boeking` heeft geen menu en geen footer (zoals de pakketboeking) en
vraagt achtereenvolgens afhalen of leveren (`WijzeKeuze`, met transport en tijdslot of
leveradres), gegevens en betaling. `/verhuur/machines/bevestiging` is de `return_url` van
`api/afhaal-checkout.ts`. Catalogus en winkelwagen zijn om te verkopen, de funnel om af te
ronden.

Leveren kost `LOSSE_LEVERING_BASIS` plus het zonetarief van de postcode (`losseLevering`
in `src/lib/afhalen.ts`): de zonetarieven dekken enkel de meerkost boven de thuiszone, en
bij losse machines zit die thuiszone niet in de huur. De online korting gaat niet over
het transport. Een losse levering heeft `metadata.type = "losse_levering"`, een afhaling
`"afhaal"`; `sessionToVernast` zet bij beide de machines in plaats van een pakketnaam.

De winkelwagen staat in `localStorage` (`src/hooks/useAfhaalWagen.ts`) en gaat altijd door
`parseSelection` — wat erin staat is een voorkeur, de server rekent opnieuw. Links met
`?d=…&days=…&pomp=1` (toestelpagina, condenspompfiche) vullen de wagen aan en worden daarna
uit de URL gehaald. De pagina's dragen `className="v3c as"`: `.v3c` voor de opmaak van
`V3Header`, `.as` (`src/styles/afhaalshop.css`) voor de rest. Een huurperiode is altijd een
hele week uit `PICKUP_PERIODS`; een vrij aantal dagen valt server-side terug op één week.
Incl./excl. btw volgt de sitebrede klantkeuze (`useKlant`), niet een eigen instelling.

De webshop is alleen Nederlands: FR/EN krijgen via `handle.perTaal` nog de vorige
afhaalpagina (`VerhuurAfhalenVertaaldPage`) op hun bestaande adressen.

### Google Ads hangt aan één container, niet aan de code

De site draagt één Google-tag: de GTM-container in `index.html`. Conversielabels
staan in de container en niet hier, zodat een nieuwe conversie geen deploy kost.
Wat de site stuurt staat in `src/lib/gtm.ts` (`EVENTS`), wat er in de container
tegenover hoort te staan in `docs/google-ads.md`.

Drie dingen om te onthouden. De **toestemming** heeft één bron,
`src/lib/toestemming.ts`: `index.html` zet Consent Mode v2 op geweigerd en
`meldToestemming()` werkt dat bij — zet daar dus nooit een tweede kopie van die
logica neer. De **CSP in `vercel.json`** moet elke nieuwe host toelaten, anders
laadt de tag gewoon niet (en dat is precies waarom de snippet van Google Ads het
hier niet deed). En een **paginaweergave** komt van `pagina_bekeken` uit de
Layout, niet van "Alle pagina's": de router herlaadt niets, en de ingebouwde
trigger "Geschiedeniswijziging" telt ook de `replace`-navigaties waarmee de
boeking haar querystring opruimt.

Alleen een betaalde bestelling draagt een `waarde`, altijd excl. btw. Een
aanvraag stuurt haar bedrag als `bedrag_aanvraag` — anders staat er omzet in Ads
die nooit binnenkwam.

### SEO-metadata staat op één plek

Titel en beschrijving van elke route staan in `src/data/seo.ts`, niet in de pagina zelf —
zo is kannibalisatie tussen twee pagina's op dezelfde zoekintentie meteen zichtbaar. De
pagina rendert ze via `<PageMeta>`, dat ook canonical, OG-tags en JSON-LD zet.

`scripts/generate-seo-files.mjs` leidt na de build `sitemap.xml` en `robots.txt` af uit de
HTML in `dist/`: wat geprerenderd is en niet op `noindex` staat, staat in de sitemap. Zet
`noindex: true` in `seo.ts` voor bevestigings- en checkout-stappen. `node
scripts/audit-seo.mjs` (na een build) controleert de output op dunne pagina's, ontbrekende
canonicals en dubbele titels; `--live` checkt bovendien of het domein in de canonicals deze
site uitlevert.

Een pagina toevoegen raakt dus vier bestanden: route in `src/App.tsx`, metadata in
`src/data/seo.ts`, link in `src/data/navigation.ts` (beide footers lezen die lijst — zonder
entry wordt de pagina een wees die alleen via de sitemap bestaat) en eventueel een redirect
in `vercel.json`.

Naast `sitemap.xml` staat er een **zichtbare sitemap** op `/sitemap`
(`src/pages/SitemapPage.tsx`), opgebouwd uit `navigation.ts` en de datalijsten — dus niets
om bij te houden. `audit-seo.mjs` faalt wanneer een geïndexeerde pagina er niet vanaf
gelinkt wordt; dat is in de praktijk de controle of je `navigation.ts`-entry er is.

### De URL van een toestelpagina is een slug, niet de sleutel

`/verhuur/toestel/bouwdroger-70-liter`, niet `/verhuur/toestel/ttk350` — zie `TOESTEL_SLUG`
in `src/data/verhuur.ts`. De sleutels (`ttk350`) blijven overal elders staan: in verstuurde
orders, in de Stripe-metadata, in het portaal. Bouw een URL dus nooit zelf op maar gebruik
`toestelPad(key)`, en vertaal een URL terug met `toestelKey(slug)`. De getallen in de slugs
zijn met opzet bevroren: ze volgen niet wat het portaal publiceert, want een URL die bij
een prijspublicatie verspringt verliest zijn posities.

### `src/lib/` draait aan beide kanten

De modules in `src/lib/` worden zowel door de browser als door de serverless functies in
`api/` geïmporteerd. Die functies draaien buiten de Vite-alias, dus:

- **imports vanuit `api/` en binnen `src/lib/`: relatief, met expliciete `.js`-extensie**
  (`../src/lib/booking.js`) — niet `@/`
- `@/` mag wel in componenten en pagina's

Breek je dit, dan blijft `vite dev` gewoon werken en faalt pas de deploy.

### Geld wordt altijd server-side herrekend

Wat de browser als bedrag meestuurt telt nergens mee. `api/checkout.ts`,
`api/afhaal-checkout.ts` en `src/lib/orderIntake.ts` rekenen opnieuw uit de
pakketconfiguratie en de gepubliceerde tarieven. `orderIntake.ts` gebruikt daarnaast een
**allowlist** van velden: alles daarbuiten valt stil weg, zodat een afzender geen `status`
of bedrag kan zetten.

Prijzen op het scherm en prijzen bij Stripe komen uit dezelfde module (`src/lib/booking.ts`,
`src/lib/verhuur.ts`), zodat ze per definitie gelijk zijn. Ook de publieke tarieflijst
(`src/data/tarieflijst.ts`) en het toestellenmenu (`src/data/navigation.ts`) leiden af uit
`PRODUCTS` in `src/data/verhuur.ts` — er stonden ooit verzonnen bedragen op /prijzen. Typ
nooit een bedrag over in een pagina.

Btw: de catalogus rekent **excl.**, Stripe int **bruto**. In de Stripe-metadata staat
`totaal`/`korting` excl. en `totaal_incl_btw`/`nu_betaald` incl.

### Drie wegen naar het portaal

Een betaalde order bereikt `bouwdroger_orders` langs:

1. `api/stripe-webhook.ts` — het `checkout.session.completed`-event
2. `api/checkout-session.ts` — de terugkeer van de betaler zelf
3. `api/reconcile-orders.ts` — dagelijkse cron die recente betaalde sessies opnieuw aanbiedt

Dat mag botweg: de webhook aan de Vernast-kant is **idempotent op `(source, external_id)`**.
Wie er eerst is maakt niet uit. Voeg nooit een "eerst kijken of hij al bestaat"-stap toe;
die is de reden dat er ooit dubbele orders stonden. Zie `src/lib/vernastOrder.ts`.

### Holds en beschikbaarheid

`api/checkout.ts` legt bij het aanmaken van een sessie de toestellen apart (30 min, gelijk
aan `expires_at` van de Stripe-sessie). Vrijgeven gebeurt op drie plaatsen: bij een nieuwe
poging van dezelfde bezoeker (`releaseSession`), bij `checkout.session.expired` in de
webhook, en via `api/booking-release.ts` wanneer de pagina herladen wordt met een oude
sessie in `sessionStorage`.

`api/availability.ts` is **comfort** — het schakelt volle datums uit in de wizard. De harde
controle staat in de checkout-routes en geeft een 409. Faalt de controle zelf (Vernast
onbereikbaar), dan weigert de route de boeking met een 503 (`controle_onbereikbaar`) en
slaat ze alarm per mail en Slack, hoogstens één keer per kwartier — zie
`availabilityVerdict` in `src/lib/availability.ts`. Tot 20-10-2026 ging de boeking dan
door, en boekte iedereen tijdens een storing blind. Een mislukte hold blijft wél
fail-soft.

### Betaalsplitsing

Twee keuzes: volledig online (5% korting) of een vaste orderbevestiging waarna het saldo
**bij de installatie** betaald wordt. Dat saldo loopt via `api/saldo.ts` — de technieker
toont een QR, de klant scant en betaalt. Die tweede sessie draagt `metadata.type ===
BALANCE_TYPE` en **werkt de bestaande order bij** in plaats van een nieuwe te maken; dát
moment maakt in het portaal de factuur.

### Fail-soft op mail en Slack

`src/lib/mail.ts` (Brevo-sjablonen) en `src/lib/slack.ts` slaan hun bericht over met een
logregel als de bijbehorende env-variabele ontbreekt — niets breekt. Zo kan elke mail apart
aangezet worden zodra zijn sjabloon klaar is. Houd dat patroon aan bij nieuwe meldingen.

`src/lib/sentCopy.ts` zet achteraf een kopie in de map Verzonden via een Google
service-account (`users.messages.insert`). Dat wachten op de gerenderde HTML bij Brevo valt
buiten het antwoord van de functie.

### Bijlagen gaan niet door de functie heen

Het vraagformulier op de homepage (`V3Cta` → `api/vraag.ts`) laat foto's toe. De browser
vraagt eerst upload-plekken aan bij `api/vraag-uploads.ts` en uploadt daarna rechtstreeks
naar de signed URL. Reden: Vercel weigert een grote body nog vóór de handler start, en een
foto van een ondergelopen kelder is zo 8 MB. Nieuwe uploads horen hetzelfde patroon te
volgen.

### `src/data/tarieven.ts` is gegenereerd

Geschreven door `scripts/fetch-tarieven.mjs` vóór elke build, uit het portaal. **Nooit met
de hand aanpassen** — een prijswijziging gebeurt in het portaal (tab Pakketten →
publiceren). Het bestand staat wel in git: het is de terugval als Vernast tijdens een build
onbereikbaar is.

### Rate limiting

`src/lib/rateLimit.ts` telt in het geheugen van één functie-instantie — een drempel, geen
slot. `gate()` heeft twee grenzen: `attempt()` vóór het parsen (ruim, alle aanvragen) en
`accept()` vlak vóór de dure operatie. Roep ze in die volgorde aan.

### Crons

Twee Cloudflare Cron Triggers (`triggers.crons` in `wrangler.jsonc`, sinds #38 —
voordien de twee Vercel Hobby-crons): `/api/reconcile-orders` om 04:00,
`/api/reminders` om 13:00. `reminders.ts` combineert
twee taken in één run — een erfenis van die Vercel-limiet. Een nieuwe cron kan nu wel, maar
een derde herinnering past evengoed in die run.

### Het 3D-huis is gedeeld met Vernast-v2.0 (`src/huis3d/`)

Het huis, de straat en het woningmodel van de droogsimulator zijn **dezelfde bestanden** als
die van de vochtsimulator in Vernast-v2.0. Deze repo is de bron; Vernast heeft een kopie die
`npm run huis3d:sync` daar bijwerkt en `huis3d:check` bewaakt. Een fix aan het huis hoort dus
hier, en beide simulators krijgen hem. Regels en werkwijze: `src/huis3d/README.md`.
Straatbeelden renderen: `scripts/simulator-3d/render-straat.sh` (Blender-werkmap `~/Blender/huis3d`).
Waarom: de twee kopieën liepen in twee dagen ~600 regels uit elkaar, en een dakfix hier kwam
nooit in de vochtsimulator (ontbrekende hoek in het dak, 26-11-2026).

### `src/lib/droogplan/` is een kopie van het interne gereedschap

De rekenkern die uit de antwoorden van de klant een droogplan maakt — toestellen
per bouwlaag, de eerste huurperiode en de prijs — is overgenomen uit **"Vernast ·
Droogplan" versie 35.32**, het interne HTML-gereedschap. Dat gereedschap is de
bron; deze map is de kopie waarmee de site rekent, net zoals `src/huis3d/` de bron
is voor de vochtsimulator. **Een rekenregel wijzigen doe je eerst daar**, anders
belooft de site iets anders dan de offerte die Vernast intern maakt.

De modules volgen de naden van de engine (`meetkunde` → `lagen` → `klimaat` →
`toestellen` → `droging` → `stroom` → `ventilatoren` → `plan` → `pakket`), zodat
een volgende versie ernaast te leggen valt. Wat er bewust niet in zit, en de zeven
punten waarop de beschrijving bij de overdracht afweek van het document, staan in
`src/lib/droogplan/README.md`.

Twee dingen om te onthouden: de huur is hier het dagtarief maal de aangerekende
dagen (lineair), niet de weekstaffel van de catalogus­pakketten — die geldt alleen
voor een toestel met `packageHeatRate`. En `droogplan()` geeft `voorstel: null`
met een vraag in `waarom` wanneer de werf nog iets open laat; dat is met opzet
geen pakket met een geraden termijn.

## Conventies

- Commentaar legt **waarom** uit, niet wat — vaak met de fout die eraan voorafging. Volg die
  toon; een nieuwe drempel of allowlist zonder motivering is hier onvolledig.
- Tests staan in `src/test/` met Nederlandse namen (`saldoBijInstallatie.test.ts`,
  beschrijvingen als "doet niets zonder de sessie van de oorspronkelijke boeking").
- Commits: conventional type + Nederlandse beschrijving — `fix(saldo): de betaalknop zag
  eruit als platte tekst`.
- TypeScript staat **niet** op `strict` (`tsconfig.app.json`). Externe input toch als
  `unknown` behandelen en narrowen — zie `strings()` in `api/checkout.ts`.
- Publieke endpoints geven niet meer terug dan de pagina nodig heeft. `api/saldo.ts`,
  `api/extension.ts` en `api/checkout-session.ts` laten bewust naam, adres en e-mail achter.
- Stripe-routes beantwoorden alleen sessies die door onze eigen checkout zijn aangemaakt
  (`isReference`), zodat ze geen venster op de rest van het account worden.

## Valkuilen

- **`api/` draait niet onder `npm run dev`.** Wie een route test, gebruikt `npm run dev:api`
  — die luistert op :3000, niet :8080.
- **Deze repo is publiek.** Security-bevindingen horen in de vault, niet hier; zie
  `docs/security.md` voor wat er wél in mag. Env-vars alleen bij naam.
- **Stripe-omgevingen lopen uiteen**: live op production/preview, sandbox op development. De
  publiceerbare sleutel komt uit het antwoord van `api/checkout.ts`, niet uit een
  `VITE_`-variabele, juist zodat ze bij dezelfde omgeving hoort als de geheime.
- Nieuwe dependency die in een lazy geladen route belandt: zet hem in `optimizeDeps.include`
  in `vite.config.ts`. Anders her-optimaliseert Vite midden in een sessie en krijg je een
  tweede kopie van React ("Cannot read properties of null (reading 'useRef')").
- `vercel.json` bevat ~50 redirects van de oude Shopify-URL's. Route hernoemen betekent daar
  een redirect bij.
- **`experimentalMinChunkSize` niet aanzetten** in `vite.config.ts`. De dertig piepkleine
  icoon-chunks samenvoegen lijkt gratis winst, maar rollup gooit daarbij de manifest door
  elkaar waaruit vite-react-ssg zijn `modulepreload`-regels afleidt: /realisaties hield er
  nog 2 over van de 13, en die chunks worden dan pas ná de entry ontdekt.
- **Meet performance nooit tegen een gewone `node http`-server.** Die praat HTTP/1.1 zonder
  compressie; de render-blokkerende CSS komt daar achter een rij JS-chunks te staan en elke
  meting wijst de verkeerde kant op. Vercel serveert HTTP/2 met brotli — meet daartegen, of
  tegen de live site.

Omgevingsvariabelen, mail-sjablonen en de Slack-webhook staan uitgeschreven in `README.md`.
