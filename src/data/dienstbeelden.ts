export const bestanden = ["dienst-levering-v2", "dienst-vochtmeting", "dienst-installatie", "pakket-leefruimte-v2", "pakket-twee-verdiepingen-v3", "pakket-condenspompen-v3", "dienst-controle", "dienst-ophaling"];
/*
  Kop, inleiding en bijschriften herschreven (07-12-2026, op vraag): "Zo kan de
  droging er bij u uitzien" en "ontdek onze aanpak" zeiden niet wat de klant
  eraan heeft. Nu actief en vanuit "wij doen het werk". De noot over de
  AI-beelden blijft ongewijzigd: zonder die noot lezen de beelden als echte
  klantwerven.
*/
export const COPY = {
  nl: {
    kick: "Zo werken wij", title: "Wij doen het werk. U ziet uw werf drogen.",
    intro: "Leveren, meten, plaatsen en weer ophalen: dat doen wij. U hoeft niets te sjouwen of in te stellen.",
    note: "AI-gegenereerde voorbeeldbeelden, geen klantrealisaties. De opstelling wordt afgestemd op uw kamers en de inhoud van uw pakket. De aantallen in deze beelden zijn illustratief; uw inbegrepen toestellen staan hierboven. Condenspompen zijn optioneel toebehoren.",
    labels: ["Levering", "Vochtmeting", "Installatie", "In de leefruimte", "Twee verdiepingen", "Met condenspompen", "Controle", "Ophaling"],
    captions: ["Wij brengen alles tot op uw werf, op de dag die u kiest.", "Bij de start meten we hoe nat chape en pleisterwerk zijn. Zo weet u waar u staat.", "Onze technieker zet elk toestel op de juiste plek en stelt het in.", "Bouwdroger en ventilator in een leefruimte: wij kiezen per kamer de beste plaats.", "Twee verdiepingen? Wij verdelen de toestellen over elke ruimte die moet drogen.", "Met de optionele condenspompen loopt het water vanzelf weg, dag en nacht.", "Tussentijds controleren we de opstelling, als u dat wenst.", "Droog? Dan halen wij alles weer op."],
    previous: "Vorige foto", next: "Volgende foto",
  },
  fr: {
    kick: "Notre méthode", title: "Nous faisons le travail. Vous voyez votre chantier sécher.",
    intro: "Livrer, mesurer, installer et reprendre : nous nous en chargeons. Vous n’avez rien à porter ni à régler.",
    note: "Illustrations générées par IA, pas des réalisations chez des clients. L’installation dépend des pièces et du contenu de votre forfait. Les quantités montrées sont indicatives ; les appareils inclus figurent ci-dessus. Les pompes à condensats sont des accessoires en option.",
    labels: ["Livraison", "Mesure d’humidité", "Installation", "Pièce de vie", "Deux étages", "Pompes à condensats", "Contrôle", "Reprise"],
    captions: ["Nous livrons tout sur votre chantier, le jour de votre choix.", "Au départ, nous mesurons l’humidité de la chape et du plafonnage. Vous savez où vous en êtes.", "Notre technicien place chaque appareil au bon endroit et le règle.", "Déshumidificateur et ventilateur dans une pièce de vie : nous choisissons le meilleur emplacement pièce par pièce.", "Deux étages ? Nous répartissons les appareils dans chaque pièce à sécher.", "Avec les pompes à condensats en option, l’eau s’évacue toute seule, jour et nuit.", "En cours de séchage, nous contrôlons l’installation si vous le souhaitez.", "C’est sec ? Nous reprenons tout."],
    previous: "Photo précédente", next: "Photo suivante",
  },
  en: {
    kick: "How we work", title: "We do the work. You watch your site dry.",
    intro: "Delivery, measuring, set-up and collection: we take care of it. Nothing for you to carry or configure.",
    note: "AI-generated example images, not customer projects. The setup depends on your rooms and package contents. Equipment numbers in these images are illustrative; your included equipment is listed above. Condensate pumps are optional accessories.",
    labels: ["Delivery", "Moisture check", "Installation", "Living area", "Two floors", "Condensate pumps", "Inspection", "Collection"],
    captions: ["We bring everything to your site, on the day you choose.", "At the start we measure how wet the screed and plaster are, so you know where you stand.", "Our technician puts every unit in the right spot and sets it up.", "Dehumidifier and fan in a living area: we pick the best spot room by room.", "Two floors? We spread the units over every room that needs drying.", "With the optional condensate pumps the water drains by itself, day and night.", "During drying we check the set-up, if you would like us to.", "Dry? Then we collect everything."],
    previous: "Previous photo", next: "Next photo",
  },
};

export const PROCES_INDEXEN = [0, 1, 2, 3, 6, 7];
export function dienstBeeldPad(i: number): string {
  const naam = bestanden[i];
  return "/vernast/" + naam.replace(/-v\d+$/, "") + "-voorbeeld" + (naam.match(/-v\d+$/)?.[0] ?? "") + ".webp";
}
export function procesBeelden(taal: "nl" | "fr" | "en") {
  return PROCES_INDEXEN.map(i => ({src: dienstBeeldPad(i), alt: COPY[taal].captions[i], label: COPY[taal].labels[i]}));
}
