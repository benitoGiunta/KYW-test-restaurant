// Contenu propre à la direction « L'enveloppe » : libellés, photos liées aux onglets, garde-fous du cahier.
import { site } from './site';
import { fr } from '../lib/fr';
import type { Realisation } from './types';

export const CTA = fr('Décrire mon projet de toiture ou d’isolation');
export const CTA_COURT = fr('Décrire mon projet');

const chemin = (nom: string) =>
  Object.keys(site.actifs).find((k) => k.endsWith(`/${nom}.webp`)) ?? `photos/${nom}.webp`;

/** Photo liée à chaque inclus d'un service (même ordre que services[].inclus) ; null : l'onglet reste en texte. */
export const photosInclus: Record<string, (string | null)[]> = Object.fromEntries(
  Object.entries({
    'construction-neuve': ['garage-piscine-05', 'garage-piscine-06', 'garage-piscine-01', 'neuf-05', null],
    renovation: ['transformation-03', 'transformation-04', 'renovation-01'],
    extensions: ['annexe-03', 'garage-piscine-03'],
    // Toiture plate : aucune photo du dossier ne montre la membrane (annexe-05 = une façade bardée) ; l'onglet reste en texte.
    'toiture-facade': [null, 'transformation-02', 'annexe-08'],
    interieur: ['transformation-05', null, null, 'direct-2592', 'renovation-03', null],
    exterieur: ['exterieur-05', 'terrasse-02', 'exterieur-06', 'garage-piscine-08', null],
  }).map(([k, v]) => [k, v.map((n) => (n ? chemin(n) : null))]),
);

/** Ce que désigne chaque inclus de l'enveloppe, en termes de métier (aucun fait sur l'entreprise). */
export const explications: string[] = [
  'La couverture d’un toit plat : une membrane de caoutchouc synthétique qui arrête l’eau.',
  'Des panneaux posés contre le mur, rang par rang, avant le parement.',
  'Une peau rapportée sur la façade, en lames de bois ou en panneaux Eternit.',
].map(fr);

/** Largeur d'affichage maximale : largeur_max d'actifs.json, et 640 px pour l'intérieur et la toiture plate. */
export function largeurMax(src: string): number {
  const a = site.actifs[src];
  const max = a?.largeur_max ?? 640;
  return /(sanitaire|renovation|direct-2592|annexe-05)/.test(src) ? Math.min(max, 640) : max;
}

/** Légende : le sujet de la photo, tel quel (aucun méta-discours sur l'état de la photo). */
/** Légende « à remarquer » des photos de l'accueil et de l'entreprise : ce qu'il faut voir dans le travail (tiré du sujet). */
export const remarquer: Record<string, string> = {
  'transformation-08': 'Longère en brique : la toiture neuve en tuiles noires, percée de fenêtres de toit',
  'transformation-01': 'La grange avant travaux : pierre et brique, jardin en friche',
  'transformation-03': 'Grange en rénovation : parement en pierre, pignon vitré, oculus et porte en bois',
  'exterieur-08': 'Volume neuf en brique claire monté autour d’une cour pavée',
};
export function legendeD10(src: string): string | null {
  const a = site.actifs[src];
  if (!a?.sujet) return null;
  const id = src.split('/').pop()!.replace('.webp', '');
  if (remarquer[id]) return fr(remarquer[id]);
  return fr(a.sujet);
}

/** annexe-05 est réservée à l'onglet « Toiture plate » : elle n'entre pas dans les fiches ni l'index. */
// sanitaire-06 montre le photographe dans le miroir : jamais en première photo.
const enDernier = (p: string) => (p.includes('sanitaire-06') ? 1 : 0);
export const photosDe = (r: Realisation): string[] => (r.photos ?? []).filter((p) => !p.includes('annexe-05') && (site.actifs[p]?.largeur_max ?? 640) >= 400)
  .sort((a, b) => enDernier(a) - enDernier(b));
/** Couverture : une vue d'ensemble (jamais un « Détail »), finie de préférence, sinon la dernière vue d'ensemble. */
export const couvertureDe = (r: Realisation): string | null => {
  const p = photosDe(r);
  const ensemble = p.filter((x) => !/^détail/i.test(site.actifs[x]?.sujet ?? ''));
  return ensemble.find((x) => site.actifs[x]?.phase === 'fini') ?? ensemble[ensemble.length - 1] ?? p[0] ?? null;
};

/** Légende courte (fiches, vignettes) : la première proposition du sujet, jusqu'au premier « ; » puis à la première
 *  virgule ; le sujet entier reste dans l'alt. Aucun état ajouté (revue de collection : méta-discours). */
export function legendeCourte(src: string): string | null {
  const a = site.actifs[src];
  if (!a?.sujet) return null;
  const s = a.sujet.split(/\s*;\s*/)[0].split(/,\s+/)[0].trim();
  const enCours = a.phase === 'en_cours' && !/avant travaux|en cours|en construction|gros œuvre|en élévation|avant coulage/i.test(s);
  // « Grange rénovée (chantier en cours) » se contredit : « Grange en rénovation ».
  if (enCours && /\brénovée?s?\b/.test(s)) return fr(s.replace(/\brénovée?s?\b/, 'en rénovation'));
  return fr(s);
}

/** Note de métier propre à chaque page de service : comment se lit ce type de travaux (aucun fait sur l'entreprise). */
export const notes: Record<string, string> = Object.fromEntries(Object.entries({
  'construction-neuve': 'Un gros œuvre se lit du sol vers le haut : le terrain, les égouts, la dalle, puis les murs. Si un architecte a dessiné les plans, joignez-les à votre demande : ils fixent les ouvertures et les niveaux.',
  renovation: 'Dans un bâtiment ancien, on commence par regarder ce qui porte : murs, linteaux, planchers. Une baie ne s’ouvre qu’après avoir reporté la charge. Dites-nous ce que vous voulez garder et ce qui doit changer.',
  extensions: 'Une annexe se monte souvent à l’extérieur avant que le mur existant ne s’ouvre, ce qui limite la gêne pour la maison. Précisez la place disponible, l’usage prévu et l’accès au jardin.',
  'toiture-facade': 'La couverture, l’isolant et la peau de façade se répondent : l’eau doit s’écouler et le mur rester sec. Dites-nous l’âge de la maison, ce qui existe déjà sur les murs et la partie du toit concernée.',
  interieur: 'À l’intérieur, l’ordre compte : les conduites avant les chapes, les cloisons avant les enduits, le carrelage en dernier. Indiquez les pièces concernées et si la maison reste habitée pendant les travaux.',
  exterieur: 'Dehors, tout part des niveaux et de l’écoulement de l’eau : une terrasse ou un pavage se posent avec une pente qui éloigne la pluie des murs. Une photo du terrain tel qu’il est nous aide à le lire.',
}).map(([k, v]) => [k, fr(v)]));

/** Intertitre de la note de métier : il dit ce que la note explique. */
export const titresNotes: Record<string, string> = {
  'construction-neuve': 'Un gros œuvre se lit du sol vers le haut', renovation: 'Dans l’ancien, d’abord ce qui porte',
  extensions: 'Une annexe se monte dehors d’abord', 'toiture-facade': 'Toit, isolant et façade se répondent',
  interieur: 'L’ordre des travaux à l’intérieur', exterieur: 'Dehors, les niveaux et l’eau',
};

/** Sur la page du service, l'enveloppe se décrit autrement qu'à l'accueil. */
export const explicationsService: string[] = [
  'Étanchéité posée sur un toit plat, avec une attention particulière aux relevés le long des murs.',
  'Les panneaux se serrent les uns contre les autres : chaque joint ouvert laisse passer le froid.',
  'Le parement protège l’isolant de la pluie et donne son aspect à la façade.',
].map(fr);

// ---- Phase 2b : pages intérieures ----
import exemplesBruts from './client/exemples.json';
import { servicesDe } from './metier';

/** Texte générique du métier (exemples.json, matière sans fait sur l'entreprise), rendu tel quel. */
export const exemple = (id: string): string | null => {
  const x = (exemplesBruts as { id: string; matiere?: string }[]).find((m) => m.id === id);
  return x?.matiere ? fr(x.matiere) : null;
};

/** Étiquettes d'une photo : son sujet découpé à chaque deux-points, point-virgule ou virgule, reliées par des filets. */
export function etiquettesDe(src: string): string[] {
  const a = site.actifs[src];
  if (!a?.sujet) return [];
  const morceaux = a.sujet.split(/\s*[:;,]\s+/).map((m) => m.trim()).filter(Boolean)
    .map((m) => m.charAt(0).toUpperCase() + m.slice(1));
  return morceaux.map(fr);
}

/** Capacités entrepreneuriales enregistrées (garanties[1].detail découpé) et date d'enregistrement. */
const capacite = site.certifications?.find((c) => /capacit/i.test(c.nom)) ?? null;
export const capacitesEnregistrees: string[] = (capacite?.detail?.split(':')[1] ?? '').split(';').map((c) => c.trim()).filter(Boolean)
  .map((c) => fr(c.charAt(0).toUpperCase() + c.slice(1)));
export const capacitesDepuis = capacite?.detail?.match(/depuis le ([^:]+)/)?.[1]?.trim() ?? null;
export const preuveCapacites = capacite?.preuve ?? null;
export const inscription = site.certifications?.find((c) => /BCE/.test(c.nom)) ?? null;

/** Capacité enregistrée qui couvre chaque service (libellés exacts de garanties[1].detail). */
export const capaciteService: Record<string, string[]> = {
  'construction-neuve': ['Gros œuvre'],
  renovation: ['Entreprise générale', 'Gros œuvre'],
  extensions: ['Gros œuvre', 'Menuiserie générale'],
  'toiture-facade': ['Toiture, étanchéité'],
  interieur: ['Carrelage, marbre, pierre naturelle', 'Plafonnage, cimentage, chape', 'Installation (chauffage, climatisation, sanitaire, gaz)'],
  exterieur: ['Carrelage, marbre, pierre naturelle', 'Gros œuvre'],
};
/** Service relié à chaque capacité (page entreprise) ; null : capacité sans service publié. */
export const serviceDeCapacite = (cap: string): string | null =>
  Object.entries(capaciteService).find(([, v]) => v.some((x) => fr(x) === cap))?.[0] ?? null;

/** Conseil du métier propre à chaque service (exemples.json). */
export const conseilService: Record<string, string> = {
  extensions: 'vivre-pendant-les-travaux',
};

/** Chantiers voisins d'une réalisation : même type d'abord, puis un service commun ; 3 au plus. */
export function voisines(r: Realisation): Realisation[] {
  const autres = (site.realisations ?? []).filter((x) => x.slug !== r.slug);
  const ids = new Set(servicesDe(r).map((s) => s.id));
  const memeType = autres.filter((x) => x.type && x.type === r.type);
  const commun = autres.filter((x) => !memeType.includes(x) && servicesDe(x).some((s) => ids.has(s.id)));
  return [...memeType, ...commun].slice(0, 3);
}
