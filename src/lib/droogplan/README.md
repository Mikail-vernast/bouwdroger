# Droogplan

De rekenkern achter het droogplan: wat de klant invult gaat erin, toestellen per
bouwlaag, de eerste huurperiode en de prijs komen eruit.

## Dit is een kopie, niet de bron

Overgenomen uit het interne gereedschap **"Vernast · Droogplan" versie 35.32**
(`Vernast_Droogplan_35.32.html`, het `worker-engine`-script). Dat gereedschap is
de bron. De modules hier volgen de naden die de engine zelf al had, zodat een
volgende versie ernaast te leggen valt — hetzelfde idee als `src/huis3d/`, dat
gedeeld is met Vernast-v2.0.

**Een rekenregel wijzigen doe je dus eerst in het gereedschap.** Wie hier een
getal aanpast zonder de bron mee te nemen, laat de site iets anders beloven dan
de offerte die Vernast intern maakt.

| module | wat erin zit | bron in 35.32 |
|---|---|---|
| `basis.ts` | notatie, huurtermijn, dagtarief | `fmt`, `bookedDays`, `rentalUnit` |
| `kalibratie.ts` | materialen, woningprofielen, instelbare factoren | `MATERIALS`, `DRIVERS`, `SURFACE_PROFILES` |
| `toestellen.ts` | fiches, capaciteitscurves, bedrijfsstroom, ventilatorstanden | `FLEET`, `capacity`, `deviceIssue` |
| `invoer.ts` | wat een plan als invoer krijgt, plus de controle erop | `inputIssue` |
| `meetkunde.ts` | vloer, muur, plafond, openingen, volume | `geometry`, `roomGeometry` |
| `lagen.ts` | waterlast, grenswaarde, referentieduur, wachttijd | `target`, `layers` |
| `klimaat.ts` | dampdruk, warmteverlies, huurverwarming, koudescenario | `heatingPhase`, `planningCase` |
| `stroom.ts` | kringen in ampère en de verdeling van de toestellen | `powerSurvey`, `searchElectric` |
| `ventilatoren.ts` | norm per bouwlaag, plaatsing, contactberekening | `fanLevelTargets`, `zoneContactCalc` |
| `droging.ts` | de droogsimulatie per fase | `drying`, `evaluate` |
| `pakket.ts` | welk voorstel de klant krijgt | `selectCustomerPackage` |
| `plan.ts` | de zoektocht over alle combinaties | `solve` |
| `voorraad.ts` | vrij in de agenda, en de alternatieven bij een tekort | `replacementCandidates`, `stockFits`, `stockRank` |
| `ruimtes.ts` | van de plattegrond naar geselecteerde ruimtes | — |
| `vloot.ts` | de fiches met de tarieven uit het portaal | — |
| `index.ts` | de ingang `droogplan()` en de vorm van het antwoord | — |
| `onzeker.ts` | "dat weet ik niet": gunstige aanname plus meerkost | — |

De laatste vier zijn toegevoegd voor de site; de rest is port.

**209 van de 222 definities** uit het gereedschap staan erin. De dertien die
ontbreken staan hieronder, met de reden.

## Wat er bewust niet in zit

- **Het bezettingsoverzicht zelf** (`stockSchedule`, `peakReserved`,
  `bookingIssue`). Het gereedschap bouwt dat uit een tabel met reservaties; die
  tabel staat in het portaal en deze repo heeft geen database. Een tweede
  berekening van dezelfde bezetting zou een tweede waarheid opleveren over wie
  welk toestel heeft. `voorraad.ts` neemt in plaats daarvan het antwoord van
  `api/availability.ts` aan (`capacity` en `peak` per toestel) en rekent daarmee
  verder — de rangschikking van de alternatieven (`stockRank`,
  `lockedEconomics`, `replacementCandidates`) is wél overgenomen.
  `replacementSearch` zelf is vervangen door `vrijeOpstellingen()`, dat hetzelfde
  doet zonder de tweede netvariant: die vergelijkt twee voedingen tegen elkaar en
  is intern gereedschap, geen vraag van een klant.
- **De interne vergelijkingstabbladen** van het gereedschap (stresstest,
  ventilatorlab, bronnenoverzicht, voedingsvergelijking). Dat is gereedschap voor
  Vernast, geen rekenregel.
- **De metingenregistratie.** De velden ervoor (`measurements`, `profiles`) staan
  er en worden gerespecteerd, maar de site vult ze niet.

## Waar het document afwijkt van de beschrijving

Bij de overdracht lag er een beschrijving in gewone taal naast 35.32. Op zeven
punten zei die iets anders — acht intussen. **Het document is leidend**; dit staat
hier opdat niemand de beschrijving voor de regel aanziet.

1. **Ventilatoren.** De beschrijving zegt één per 80 m² en per kamerpaar. Het
   document rekent met `fanArea` = 50 m² en `fanRooms` = 1,5 ruimtes (2 bij open
   doorgangen, 1,25 bij beperkte), en altijd minstens één per bouwlaag — ook bij
   één ruimte. Let op: dat is de *norm*. Een pakket draagt de basisbezetting
   (één per bouwlaag) plus elke extra ventilator die aantoonbaar ≥ 24 u wint; de
   norm wordt pas afgedwongen met `fanSizing: "full"`.
2. **Grenswaarde.** Niet "Buildwise 1,8 tot 2,5 %". Muur in gips < 1 CM-% (Knauf
   ATG 1617); vloer: parket 1,8 (1,5 verwarmd), laminaat en klikvinyl 2,0 (1,5),
   tegel 2,0, hars 4,0 (2,5). Alleen de harsgrens komt van Buildwise.
3. **Benutting.** Er is geen 95/90/80 %-benutting. De capaciteit wordt fysisch
   herleid met `tempIndex` en `humidIndex` tegenover het fichepunt bij 30 °C en
   80 % RV. De enige 80 % in de berekening is `POWER_RESERVE` op de kringstroom.
4. **Tegels.** Vast vier weken vanaf aanleg, ongeacht de dikte. "Een week per cm"
   is de laminaatregel (1/cm tot 4 cm, dan 2/cm tot 6, daarboven 4/cm) en de
   vinylregel (1/cm tot 4, dan 2/cm).
5. **650 S en 380 ECO alleen op het gelijkvloers.** Staat niet in het document.
   `preferFloorLarge` doet het omgekeerde: het verkiest één Ultimate (650 S) per
   bouwlaag. Een 380 ECO zit niet in de vloot van 35.32.
6. **Keuzevolgorde.** Niet "zo weinig mogelijk toestellen, dan het laagste
   dagtarief". `byRentAndTime` sorteert op huurprijs in centen, dan op dagen, pas
   dán op het aantal toestellen — met een premiegrens van 10 % waarbinnen een
   snellere opstelling mag winnen.
7. **Bovengrens.** Eén vaste grens van 300 m² (`STANDARD_FLOOR_LIMIT`), met
   `maxAutoArea` als override. Niet per woningtype.

8. **"Elke bouwlaag krijgt eigen drogers."** Dat doet het document niet. De harde
   eis is dat de drogers sámen het volume van de droogzone dekken; waar ze staan
   beslist `distributeDryers` op volume en capaciteit. Eén Ultimate dekt 735 m³ —
   tot ongeveer 280 m² op 2,6 m — en staat dan op één bouwlaag, terwijl de
   verdieping alleen een ventilator krijgt. De belofte "een toestel beneden
   droogt boven niet" geldt in 35.32 dus voor de **ventilatoren** (minstens één
   per niveau), niet voor de drogers. `preferFloorLarge` zet wél één grote droger
   per bouwlaag, maar het gereedschap gebruikt dat als interne vergelijking
   (`requireLargePerLevel`), nooit als standaard. Wie het als belofte wil, zet
   `droogplan(invoer, { grootPerBouwlaag: true })`. Op 180 m² scheelt dat:
   1 Ultimate, 44 dagen, € 1.056 tegenover 2 Ultimates, 35 dagen, € 1.400.

Wat wél klopte: geen droger in een ruimte van 4 m² of kleiner, nooit een kachel
en een droger in dezelfde kamer, en dikkere chape die trager droogt zonder sprong
tussen 5 en 6 cm.

## Gebruik

```ts
import { droogplan } from "@/lib/droogplan";

const { voorstel, intern, waarom, opMaat } = droogplan({
  type: "rij", area: 100, levels: [{ name: "Gelijkvloers", rooms: 3 }, { name: "+1", rooms: 3 }],
  work: "chape", cd: 6, floorGoal: "tegel", net: "two",
});
```

`voorstel` is `null` wanneer er een vraag openstaat; `waarom` draagt die vraag
dan. Dat is met opzet: liever een vraag dan een pakket met een geraden termijn.

De huur is het dagtarief maal de aangerekende dagen — lineair, zoals in het
gereedschap. De weekstaffel van de catalogus­pakketten (`weeks_multiplier_*`)
geldt hier niet; zie de opmerking bij `HEAT_WEEK_FACTORS`.

## Tests

`src/test/droogplanVloot.test.ts` bewaakt dat de dagtarieven gelijk lopen met het
portaal én met de fiches. `droogplanLagen`, `droogplanPakket` en
`droogplanAannames` dekken de grenswaarden, de veiligheidsgrenzen, de
ventilatornorm, de termijn, de prijs en de pakketkeuze.
