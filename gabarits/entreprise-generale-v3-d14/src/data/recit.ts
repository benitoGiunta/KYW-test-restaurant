// Textes propres à la direction : récit de chaque chantier (textes et sujets d'actifs.json seulement), conseils par
// service (matière d'exemples.json, sans fait), méthode et questions reformulées sans cliché.
import { site } from './site';
import { fr } from '../lib/fr';
import type { Etape, QR } from './types';

export const RECITS: Record<string, string> = {
  'annexe-bois-terrasse': 'La maison gagne un volume couvert d’un toit plat. Le bois habille le haut du volume, des panneaux gris le bas. De grandes baies coulissantes ouvrent sur le jardin, et une terrasse dallée prolonge la pièce dehors. Pendant le chantier, la terre est encore nue au pied du volume et la baie attend ses menuiseries ; une fois fini, les dalles claires font le lien avec le jardin.',
  'annexe-brique-foncee': 'Ici, l’extension prend la forme d’un U côté jardin. Les murs sont montés en blocs, une structure métallique porte les grandes ouvertures le temps que tout se mette en place, puis la brique foncée vient en parement. Les baies attendent encore leurs menuiseries. Vu du jardin, le volume d’angle montre déjà ses grandes ouvertures, la terre de fouille encore nue à ses pieds.',
  'maison-brique-baie-cintree': 'Une maison neuve en brique, avec une grande arche qui donne sa forme à la façade. L’arche est d’abord coffrée et armée avant que la brique ne prenne le relais. La porte d’entrée reçoit un encadrement en pierre bleue, et le pignon une porte de garage sectionnelle.',
  'batiment-en-pierre': 'Une ancienne grange en pierre et en brique, au jardin en friche, est rénovée. La façade reçoit son isolation, puis son parement en pierre. Le pignon s’ouvre par une grande partie vitrée, un oculus et une porte en bois complètent l’ensemble.',
  'abords-pierre-bleue': 'Les abords de la maison sont refaits autour de la pierre bleue : marches et palier devant une façade en moellons, pavage devant la porte de garage et l’escalier d’entrée, muret en blocs noirs et jardinières côté rue. Devant l’entrée, le palier en pierre bleue répond à la porte en bois.',
  'salle-de-bain-sous-toiture': 'Sous la pente du toit, chaque centimètre compte. La baignoire se glisse sous le rampant, la douche est carrelée de noir avec une bande de mosaïque, et un meuble vasque en bois est suspendu.',
  'garage-et-piscine': 'Une piscine et le gros œuvre d’un garage dans le même chantier : on commence sous terre avec les fouilles et l’implantation, puis la dalle avec ses évacuations en attente, les murs en blocs qui montent, et pour finir la piscine enterrée avec sa plage en grands carreaux.',
  'terrasses-et-allees': 'Des terrasses et des allées : bois composite sur deux niveaux ou grandes dalles, mur en gabions et claustra, et pierre bleue dans les allées et les escaliers, avec une membrane drainante dessous.',
  'combles-amenages': 'Le grenier est aménagé sous les fenêtres de toit. Les sous-pentes sont fermées en plaques de plâtre et enduites, le parquet est posé, et la poutre d’origine reste visible. Un accès mène à une salle de bain aménagée dans le prolongement.',
};
for (const k of Object.keys(RECITS)) RECITS[k] = fr(RECITS[k]!);

/** Situation propre à un chantier quand celle de son service ne lui correspond pas (tirée de services[].inclus). */
export const SITUATION_CHANTIER: Record<string, string> = {
  'combles-amenages': 'un grenier à aménager',
  'batiment-en-pierre': 'une grange à rénover',
  'garage-et-piscine': 'un garage à construire',
  'abords-pierre-bleue': 'des abords à refaire',
};
for (const k of Object.keys(SITUATION_CHANTIER)) SITUATION_CHANTIER[k] = fr(SITUATION_CHANTIER[k]!);

export const CONSEILS: Record<string, string> = {
  'construction-neuve': 'Avant de nous écrire, rassemblez les plans s’il y en a, quelques photos du terrain et la façon dont on y accède avec un camion. Dites-nous aussi ce qui compte le plus pour vous : la brique, la pierre ou une ossature en bois. Plus la demande est précise, plus le chiffrage peut l’être.',
  renovation: 'Une photo du mur à percer, des deux côtés, en dit déjà beaucoup. Notez ce qui se trouve dessus et dessous, ce que vous voulez garder et ce que vous voulez voir disparaître. Dans une maison ancienne, ce qui se cache derrière un doublage se découvre souvent en ouvrant.',
  extensions: 'Dites-nous à quoi servira la pièce : cuisine, bureau, chambre ou garage. Joignez une photo de la façade concernée et du jardin. Une annexe se construit souvent à l’extérieur avant d’ouvrir le mur existant : la question de l’ouverture se règle au moment de préparer le chantier. Précisez enfin si la pièce doit rester de plain-pied avec la maison.',
  'toiture-facade': 'Signalez-nous les infiltrations, les zones froides et les murs que vous voyez noircir. Une photo du toit et de chaque façade suffit pour commencer. Si le bardage vous tente, dites-nous si vous préférez le bois, qui se patine, ou l’Eternit, qui demande peu d’entretien. Dites-nous aussi quelles pièces se trouvent sous le toit.',
  interieur: 'Indiquez la pièce, ce que vous voulez garder et ce qui ne sert plus. Une photo de l’existant et vos priorités font gagner du temps : douche à l’italienne ou baignoire, grenier à isoler, escalier à créer. Vous pouvez aussi dire si vous comptez habiter sur place pendant les travaux.',
  exterieur: 'Une photo du jardin prise depuis la porte et quelques mètres mesurés au pas suffisent pour démarrer. Précisez le matériau que vous imaginez, pierre, klinkers ou bois, et l’endroit où l’eau s’accumule après la pluie : c’est là que l’égouttage se prévoit.',
};
for (const k of Object.keys(CONSEILS)) CONSEILS[k] = fr(CONSEILS[k]!);

/** Conseil propre à un chantier quand celui de son service parle d'autre chose (grange : pas de « mur à percer »). */
export const CONSEILS_CHANTIER: Record<string, string> = {
  'batiment-en-pierre': 'Pour une grange ou un bâtiment ancien, envoyez une photo de chaque façade et du pignon, et dites-nous ce que le lieu doit devenir : une pièce à vivre, un atelier, un logement. Signalez l’état du toit, les fissures et les murs humides que vous voyez. Dites aussi ce que vous tenez à garder : la pierre apparente, la brique, une ancienne porte.',
};
for (const k of Object.keys(CONSEILS_CHANTIER)) CONSEILS_CHANTIER[k] = fr(CONSEILS_CHANTIER[k]!);

/** Méthode du dossier, une phrase par étape (Deroule n'en garde qu'une) : matière d'exemples.json (visite, préparation,
 *  fin de chantier), sans le cliché « devis gratuit » (le fait reste dit), sans délai ni durée. */
const TEXTES_ETAPES: Record<string, string> = {
  'Échange': 'Vous nous parlez de votre projet, en précisant l’état des murs, l’accès au chantier et ce qui se cache derrière un doublage, si vous le savez.',
  Devis: 'Nous chiffrons vos travaux poste par poste et sans frais, d’autant plus précisément que votre demande l’est.',
};
export const ETAPES: Etape[] = (site.methode ?? []).map((m) => (TEXTES_ETAPES[m.titre] ? { ...m, texte: fr(TEXTES_ETAPES[m.titre]!) } : m));

export const questionsReformulees = (liste: QR[]): QR[] => liste.map((x) => (/gratuit/i.test(x.q)
  ? { q: fr('Le devis est-il payant ?'), r: fr('Non. Parlez-nous de votre projet : nous vous conseillons puis nous le chiffrons en détail, sans frais.') }
  : x));
