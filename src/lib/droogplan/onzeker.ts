/**
 * "Dat weet ik niet" — de gunstige aanname, met de mogelijke meerkost eronder.
 *
 * Dit staat niet in het gereedschap: dat vraagt alle gegevens van een technieker
 * die ze opmeet. Een bezoeker weet de chapedikte of het projecttype vaak niet,
 * en dan is een leeg veld geen antwoord. De regel is daarom: reken met de
 * gunstige aanname — dat is wat we beloven — en zet er in één regel bij wat het
 * wordt als de voorzichtige kant klopt. Nooit omgekeerd: een voorstel dat
 * duurder uitvalt dan de prijs op het scherm is een belofte die we breken.
 */
// Relatief met .js, zoals alles in src/lib: api/ draait buiten de Vite-alias.
import { euroKort } from "./tekst.js";
import { droogplan, type Droogplan } from "./index.js";
import type { Invoer } from "./invoer.js";

export interface Aanname {
  /** het veld dat de bezoeker niet wist */
  veld: keyof Invoer;
  /** waar de berekening mee rekent: de gunstige kant */
  gunstig: unknown;
  /** wat het wordt als de andere kant klopt */
  voorzichtig: unknown;
  /** hoe het veld op het scherm heet */
  label: string;
  /** de voorzichtige kant, in woorden */
  anders: string;
}

/**
 * De gunstige en de voorzichtige kant per vraag.
 *
 * De gunstige kant is telkens die met minder water of een kortere droogtijd; de
 * voorzichtige kant is wat Vernast op de werf nog vaak aantreft. De dikte­waarden
 * volgen wat Vernast werkelijk ziet: 5 cm is een gangbare chape, 8 cm komt voor
 * bij vloerverwarming of een dikke uitvulling.
 */
export const AANNAMES: Record<string, Aanname> = {
  cd: { veld: "cd", gunstig: 5, voorzichtig: 8, label: "Chapedikte", anders: "8 cm in plaats van 5" },
  pd: { veld: "pd", gunstig: 1, voorzichtig: 2, label: "Pleisterdikte", anders: "2 cm in plaats van 1" },
  // Tegels mogen tot 2 CM-%, parket moet onder 1,8: dezelfde vloer, een langere droging.
  floorGoal: { veld: "floorGoal", gunstig: "tegel", voorzichtig: "hout", label: "Vloerafwerking", anders: "parket in plaats van tegels" },
  under: { veld: "under", gunstig: "nee", voorzichtig: "ja", label: "Vloerverwarming", anders: "met vloerverwarming" },
  heat: { veld: "heat", gunstig: "ja", voorzichtig: "nee", label: "Verwarming op de werf", anders: "een onverwarmde werf" },
  jobType: { veld: "jobType", gunstig: "new", voorzichtig: "existing", label: "Projecttype", anders: "een bestaande woning met zwakkere isolatie" },
};

export interface Meerkost {
  label: string;
  anders: string;
  /** hoeveel dagen langer; nul wanneer het niets uitmaakt */
  dagen: number;
  /** hoeveel euro meer; `null` wanneer de voorzichtige kant geen pakket oplevert */
  euro: number | null;
  /** de regel zoals ze onder het voorstel staat */
  regel: string;
}

/** De regel onder het voorstel, in gewone taal. */
export function meerkostRegel(label: string, anders: string, dagen: number, euro: number | null): string {
  if (euro == null) return label + ": bij " + anders + " maken we een droogplan op maat.";
  if (dagen <= 0 && euro <= 0) return label + ": bij " + anders + " verandert er niets aan dit voorstel.";
  const delen: string[] = [];
  if (dagen > 0) delen.push(dagen === 1 ? "één dag langer" : dagen + " dagen langer");
  if (euro > 0) delen.push(euroKort(euro) + " meer");
  return label + ": bij " + anders + " wordt het " + delen.join(" en ") + ".";
}

/**
 * Het voorstel met de gunstige aannames, plus per onzeker antwoord één regel met
 * de mogelijke meerkost.
 *
 * `onzeker` zijn de velden waarop de bezoeker "dat weet ik niet" antwoordde.
 */
export function droogplanMetAannames(invoer: Partial<Invoer>, onzeker: string[]): { plan: Droogplan; meerkosten: Meerkost[] } {
  const gunstig: Partial<Invoer> = { ...invoer };
  for (const veld of onzeker) {
    const aanname = AANNAMES[veld];
    if (aanname) (gunstig as Record<string, unknown>)[veld] = aanname.gunstig;
  }
  const plan = droogplan(gunstig);
  const basis = plan.voorstel;
  const meerkosten: Meerkost[] = [];
  for (const veld of onzeker) {
    const aanname = AANNAMES[veld];
    if (!aanname) continue;
    const anders = droogplan({ ...gunstig, [veld]: aanname.voorzichtig } as Partial<Invoer>);
    const dagen = anders.voorstel && basis ? anders.voorstel.huurdagen - basis.huurdagen : 0;
    const euro =
      anders.voorstel && basis && anders.voorstel.huur != null && basis.huur != null ? anders.voorstel.huur - basis.huur : anders.voorstel ? 0 : null;
    meerkosten.push({
      label: aanname.label,
      anders: aanname.anders,
      dagen: Math.max(0, dagen),
      euro: euro == null ? null : Math.max(0, euro),
      regel: meerkostRegel(aanname.label, aanname.anders, Math.max(0, dagen), euro == null ? null : Math.max(0, euro)),
    });
  }
  return { plan, meerkosten };
}
