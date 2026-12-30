# Google Ads-meting

De site draagt één Google-tag: de Tag Manager-container **GTM-KW3D468Q**,
na toestemming geladen op élke route, dus ook in de verhuurfunnel die geen
header en geen footer heeft, en precies dáár landt het advertentieverkeer.

Alles wat de site erin duwt staat in `src/lib/gtm.ts`. Google Ads en GA4
hangen in de container, niet in deze repo: een conversielabel hoort niet in
code die bij elke wijziging opnieuw gedeployd moet worden.

## De snippet uit Google Ads klopte niet

Wat het scherm aanreikte was:

```html
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KW3D468Q"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
```

Dat is de `gtag.js`-snippet met de URL van een *container* erin, en zo werkt
geen van beide:

1. **Er ontbreekt `gtm.start` en `event: 'gtm.js'`.** Daar gaat een "Alle
   pagina's"-trigger op af. Zonder die push laadt de container wel en vuurt er
   geen enkele tag. `gtag('js', new Date())` hoort bij gtag.js en vervangt het
   niet.
2. **De dataLayer wordt ná het script aangemaakt.** Het script staat op
   `async`, dus `gtm.js` kan draaien vóór de regel eronder.
3. **De CSP van deze site blokkeerde googletagmanager.com.** Ook een correcte
   snippet had niets geladen. `vercel.json` laat het nu toe — en dat bestand is
   de bron voor beide platformen (Cloudflare leest het via
   `scripts/generate-cloudflare-routing.mjs` naar `dist/_headers`, de Worker
   via `worker/vercelRouting.ts`).

De juiste vorm staat in `laadContainer()` in `src/lib/gtm.ts`.

## Toestemming

`index.html` zet Consent Mode v2 op **geweigerd** en laadt niets van Google. De
container komt er pas bij nadat de bezoeker marketing aanvaardde
(`laadContainer()` in `src/lib/gtm.ts`): de privacyverklaring belooft dat wij
Google niet eerder aanspreken. `src/lib/toestemming.ts` is de enige bron van de
keuze; `meldToestemming()` geeft ze door vóór de eerste render en bij elke
wijziging.

Wat vóór het antwoord gebeurt, wacht in het geheugen van de pagina
(`naAntwoord()`) en vertrekt na een ja alsnog. Intrekken wist de klik-ID en de
`_gcl`-cookies en herlaadt de pagina, want een draaiende container is niet te
stoppen.

De vertaling:

| toestemming.ts | Consent Mode v2 |
| --- | --- |
| `meting` | `analytics_storage` |
| `marketing` | `ad_storage`, `ad_user_data`, `ad_personalization` |

De poort staat **aan** sinds 30-12-2026 (`actief` in `toestemming.ts`).

## De events

De site stuurt Nederlandse eventnamen; ze staan in `EVENTS` in
`src/lib/gtm.ts`. Een naam hier wijzigen betekent een trigger in GTM wijzigen.

| event | wanneer | velden |
| --- | --- | --- |
| `pagina_bekeken` | elke route, ook de eerste | `pagina_pad`, `pagina_titel` |
| `funnel_stap` | elke stap van simulator → pakket → boeking | `stap_nummer`, `stap`, `soort`, `flow` |
| `winkelwagen_gevuld` | toestel erbíj in de machineshop | `toestel`, `aantal`, `dagen` |
| `afrekenen_gestart` | het betaalformulier staat op het scherm | `bron`, `wijze` |
| `boeking_betaald` | betaalde boeking van een droogpakket | `waarde`, `valuta`, `transactie_id`, `wat`, `huurdagen`, `nu_betaald`, `saldo` |
| `machines_betaald` | betaalde afhaling of losse levering | `waarde`, `valuta`, `transactie_id`, `wijze` |
| `boeking_aangevraagd` | boeking/reservatie zonder betaling, ook een boeking via overschrijving (`bron: overschrijving`) | `bron`, `transactie_id`, `bedrag_aanvraag` |
| `offerte_aangevraagd` | transport buiten de zones | `bron`, `wat` |
| `vraag_verzonden` | contact-, vraag- of bewaarformulier aanvaard | `bron`, `wat` |
| `contact_klik` | klik op `tel:`, `mailto:` of wa.me | `kanaal`, `pagina_pad` |

Drie regels die achter die tabel zitten:

- **`waarde` is excl. btw, in euro.** Omzet is omzet zonder btw, en zo staat in
  Ads hetzelfde getal als wat het portaal factureert. `api/checkout-session.ts`
  levert daarvoor `totalExcl`.
- **Alleen een betaalde bestelling draagt `waarde`.** Een boekingsaanvraag
  stuurt haar bedrag als `bedrag_aanvraag`, een gratis reservatie stuurt er
  geen: anders staat er omzet in Ads die nooit binnenkwam, of verdunnen nullen
  de waarde van een campagne die op omzet biedt.
- **`transactie_id` is de referentie van de order.** Elke bevestigingspagina is
  een herlaadbare URL; Google ontdubbelt daarop.

## Wat er in de container moet staan

1. **Google-tag (Google Ads)** met het conversie-ID, trigger `pagina_bekeken`.
   Níét op "Alle pagina's": de router herlaadt niets, dus die trigger vuurt
   maar één keer per bezoek, en de ingebouwde "Geschiedeniswijziging" vuurt ook
   op de `replace`-navigaties waarmee de boeking haar eigen querystring opruimt
   (`session_id`, `betaling`, `bc`). `pagina_bekeken` vuurt op het pad.
2. **Conversietracking Google Ads** per conversieactie, elk op zijn eigen
   event uit de tabel. Waarde `{{DLV - waarde}}`, valuta `{{DLV - valuta}}`,
   transactie-ID `{{DLV - transactie_id}}`.
3. **Verbeterde conversies**: een variabele "Door gebruiker verstrekte
   gegevens" met handmatige toewijzing naar `klant_email`, `klant_telefoon`,
   `klant_naam`, `klant_postcode`, `klant_land`. GTM hasht ze in de browser;
   daarom gaan ze onversleuteld mee — en alleen met toestemming voor marketing.
4. **Conversiekoppeling** (Conversion Linker) op `pagina_bekeken`.
5. **Toestemmingsinstellingen** van elke tag: de Ads-tags vereisen
   `ad_storage` + `ad_user_data`, de GA4-tags `analytics_storage`.

## Nakijken

- **Voorbeeldmodus van GTM**: aanvaard eerst de cookies, anders laadt de
  container niet en vindt Tag Assistant geen tag. De CSP laat `tagmanager.google.com` toe. Werkt de
  voorbeeldmodus niet, controleer dan eerst de console op een CSP-melding.
- **Lokaal** meet de site niet (`localhost` valt af, net als bij de
  trechtermeting). `?gtm_debug=1` zet het aan.
- **Eigen verkeer**: `?intern=1` markeert deze browser voor de trechtermeting
  in Vernast. Dat filtert Google Ads *niet* — sluit uzelf daar apart uit via
  een IP-uitsluiting in de campagne-instellingen.
- "Uw Google-tag is niet gevonden op vernast-bouwdrogers.be" in Google Ads
  betekent gewoon dat de wijziging nog niet live staat: deze repo deployt niet
  vanzelf, dat gebeurt met `npm run deploy:cf`.

## Wat er níét gebeurt

Een boeking via overschrijving telt als aanvraag, niet als aankoop: het geld komt
pas later binnen en dan is er geen browser meer die iets kan melden.

Er gaat geen conversie naar Google vanaf de server. De drie wegen waarlangs een
betaalde order het portaal bereikt (`api/stripe-webhook.ts`,
`api/checkout-session.ts`, `api/reconcile-orders.ts`) raken Google Ads niet:
een conversie telt alleen wanneer de bezoeker de bevestiging opent. Wie betaalt
en zijn tabblad sluit vóór de terugkeer van Stripe, telt dus niet mee. Dat
oplossen vraagt offline conversie-import met de gclid — die ligt klaar
(`readClickIds` in `src/lib/funnel.ts` bewaart hem dertig dagen en stuurt hem
mee naar Vernast), maar de import zelf bestaat nog niet.
