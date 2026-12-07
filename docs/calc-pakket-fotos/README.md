# Foto's voor de calculator-pakketten

`manifest.json` (gegenereerd door `scripts/calc-pakket-fotos-manifest.ts`) bevat één foto per
toestelcombinatie: 84 foto's voor 1.292 pakketten. Per foto staan de aantallen, de layout en de
exacte teksten onder de rode cijfers.

Sjabloon: "Alles in één Droogservice", de portaalfoto's `pakketen-extra-*`.
- zonder kachel: https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355090327-pakketen-extra-5.jpg
- met kachel (badges rechtsboven, kachel in het midden): https://zqzrdzpfxqlwrojxsqdl.supabase.co/storage/v1/object/public/bouwdroger-fotos/1786355100213-pakketen-extra-13.jpg
  en `referentie-met-kachels.png` (axiale ventilatoren + kachels + gemengde drogers)

Uitvoer: `public/pakketten/calc/<bestand>`, 1800×1800 jpg zoals de sjabloonfoto's.
De foto's zijn gemaakt met de ingebouwde imagegen-tool; gebruikte prompts en
gerichte correcties staan in `prompts.json`.

Lokaal bekijken vanuit de werkmap:

```bash
python3 -m http.server 8765 --directory public
```

Open `http://localhost:8765/pakketten/calc/` voor het overzicht. Met **Vernieuwen**
worden nieuw gemaakte en bijgewerkte foto's opnieuw geladen.

Elke nieuwe of gewijzigde foto afzonderlijk committen en pushen:

```bash
bash scripts/push-calc-pakket-fotos.sh --watch
```

Dit script controleert de repository en vereist branch `feat/calc-pakketten-fotos`.
Zonder `--watch` verwerkt het alleen de foto's die op dat moment aanwezig zijn.
