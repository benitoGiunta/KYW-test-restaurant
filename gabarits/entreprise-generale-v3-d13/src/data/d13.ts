// Choix propres au gabarit : questions de la demande, photos par service, légendes et ordre des chantiers.
// Seul fichier (avec site.ts) à adapter pour une autre entreprise.
import { site } from './site';
import { champ } from './charger';
import { fr } from '../lib/fr';
import type { Champ } from './types';

/** Chemin d'une photo à partir de son nom (les recadrages vivent dans photos/recadrages/). */
const chemins = [...new Set([...(site.realisations ?? []).flatMap((r) => r.photos ?? []), ...Object.keys(site.actifs ?? {})])];
export const photo = (id: string): string | null => chemins.find((p) => p.endsWith(`/${id}.webp`)) ?? null;

export const AUTRE = 'Autre chose';
export const CHOIX = [...(site.services ?? []).map((s) => s.nom), AUTRE];

const c = (nom: string, libelle: string, type: Champ['type'], obligatoire: boolean, extra: Partial<Champ> = {}): Champ =>
  ({ nom, libelle: fr(libelle), type, obligatoire, ...extra }) as Champ;

/** Montants sur une ligne (final 3, F2) : insécable entre les groupes de chiffres et avant « € ». */
const insecables = (o: string) => o.replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0').replace(/ €/g, '\u00a0€');
export const CHAMPS: Champ[] = [
  c('type_travaux', 'Devis gratuit : quels travaux ?', 'radio', true, { options: CHOIX }),
  c('commune', 'Dans quelle commune ?', 'commune', true, { autocomplete: 'address-level2' }),
  c('surface', 'Quelle surface, en mètres carrés ?', 'nombre', false, { min: 1 }),
  c('budget', 'Quel budget envisagez-vous ?', 'radio', false, { options: (champ('budget', false)?.options ?? []).map(insecables) }),
  c('echeance', 'Pour quand ?', 'radio', false, { options: champ('echeance', false)?.options ?? [] }),
  c('message', 'Que faut-il savoir de votre projet ?', 'message', false),
  c('nom', 'Votre nom', 'texte', true, { autocomplete: 'name' }),
  c('telephone', 'Votre téléphone', 'tel', true, { autocomplete: 'tel' }),
  c('email', 'Votre e-mail', 'email', false, { autocomplete: 'email' }),
];
/** Six questions (une à la fois, final 3 : surface et budget séparés) puis le récapitulatif, où l'on laisse ses coordonnées. */
export const ETAPES: string[][] = [['type_travaux'], ['commune'], ['surface'], ['budget'], ['echeance'], ['message'], ['nom', 'telephone', 'email']];
export const COURTS: Record<string, string> = {
  type_travaux: 'Travaux', commune: 'Commune', surface: 'Surface en m²', budget: 'Budget', echeance: 'Échéance', message: 'Précisions',
};

/** Photo nette de chaque service (aucune photo floue, aucune reprise d'une couverture de réalisation). */
export const PHOTOS_SERVICE: Record<string, string | null> = {
  'construction-neuve': photo('neuf-04'), renovation: photo('transformation-08'), extensions: photo('annexe-04'),
  'toiture-facade': photo('transformation-02'), interieur: photo('sanitaire-05'), exterieur: photo('exterieur-04'),
};

/** Six réalisations de l'accueil (R10 : neuf, extension, rénovation, aménagements). */
/** Héros d'accueil (jury 1, F1) : une photo de chantier à côté de la question, qui suit la réponse survolée ou choisie.
 *  Photos nettes, sous leur largeur_max dans le cadre, une par service ; seule la longère (toiture) reprend la photo d'une
 *  carte de service, faute d'une autre vue nette de toiture. Sans photo propre : la vue par défaut. */
const nomDe = (id: string) => site.services?.find((s) => s.id === id)?.nom ?? id;
export const HEROS_ACCUEIL: { defaut: string | null; parService: Record<string, string | null> } = {
  // Revue de collection (F1, R10) : au repos, les abords en pierre bleue (chantier qui n'ouvre aucun autre accueil),
  // plus la terrasse floue ; chaque service a sa propre vue nette au survol, « Autre chose » garde la vue de repos.
  // Correction collection (attribution unique des ouvertures) : annexe-05 ouvre d08 ; repos sur la terrasse dallée à
  // pergola (terrasse-03, ouvrage fini, nette ; chantier terrasse-gabions, partagé avec d09 seulement).
  // Revue b (d13-02) : repos sur une réalisation terminée du cœur de métier, nette à sa taille (angle en brique à baie
  // cintrée, maison neuve ; neuf-01 ouvre d04) ; la légende est le nom de la réalisation, lié à sa page.
  defaut: photo('neuf-08'),
  parService: {
    [nomDe('construction-neuve')]: photo('neuf-07'), [nomDe('renovation')]: photo('transformation-04'),
    [nomDe('extensions')]: photo('annexe-06'), [nomDe('toiture-facade')]: photo('transformation-08'),
    [nomDe('interieur')]: photo('direct-2592'), [nomDe('exterieur')]: photo('terrasse-04'),
  },
};
/** Légende de la photo du héros (final 3, F2 créativité) : le chantier montré, avec un lien vers sa fiche quand il en a une. */
import actifsBrutsD13 from './client/actifs.json';
export const LEGENDE_HEROS = (chemin: string | null): { texte: string; href: string | null } | null => {
  if (!chemin) return null;
  const id = chemin.split('/').pop()!.replace(/\.webp$/, '');
  const a: any = (actifsBrutsD13 as any[]).find((x) => x.id === id);
  if (!a) return null;
  const r = site.realisations?.find((x) => x.slug === a.chantier);
  if (r) return { texte: fr(r.titre), href: `/realisations/${r.slug}/` };
  return { texte: fr(String(a.sujet).split(/\s*:\s*|,\s*/)[0]), href: null };
};
/** Fiche : la vue la plus aboutie en tête (jury 1, F1), retirée de la progression et de la galerie. */
export const HEROS_FICHE: Record<string, string> = {
  'maison-brique-baie-cintree': 'neuf-01', 'annexe-brique-foncee': 'annexe-03', 'batiment-en-pierre': 'transformation-03',
  'garage-et-piscine': 'garage-piscine-08', 'annexe-bois-terrasse': 'annexe-05', 'salle-de-bain-sous-toiture': 'sanitaire-04', 'combles-amenages': 'renovation-01',
};
// « Combles aménagés » s'ouvre sur le palier et la salle de bain (renovation-01), pas sur le plafond nu (jury 1, F2).
{
  const cb = site.realisations?.find((r) => r.slug === 'combles-amenages');
  const k = cb?.photos?.findIndex((p) => String(p).endsWith('/renovation-01.webp')) ?? -1;
  if (cb?.photos && k > 0) cb.photos.unshift(...cb.photos.splice(k, 1));
}

export const ACCUEIL = ['maison-brique-baie-cintree', 'annexe-brique-foncee', 'batiment-en-pierre', 'salle-de-bain-sous-toiture', 'terrasses-et-allees', 'garage-et-piscine'];

/** Progression des chantiers photographiés à plusieurs stades : [photo, titre court, phrase utile]. */
export const PROGRESSIONS: Record<string, [string, string, string | null][]> = {
  'maison-brique-baie-cintree': [
    ['neuf-05', 'Élévation', 'Les pignons en blocs montent, la façade en brique suit.'],
    ['neuf-04', 'Arche coffrée et armée', 'La forme de la grande baie se décide avant de poser la brique.'],
    ['neuf-01', 'Menuiseries posées', 'La baie cintrée prend sa forme définitive.'],
    ['neuf-07', 'Façade arrière', 'Les vitrages s’installent en retrait, à l’abri du porte-à-faux.'],
  ],
  'annexe-brique-foncee': [
    ['annexe-07', 'Blocs et structure métallique', 'L’annexe s’appuie contre la maison existante.'],
    ['annexe-06', 'Portique et étais', 'L’acier porte la grande ouverture pendant la maçonnerie.'],
    ['annexe-03', 'Parement en brique foncée', 'Le volume d’angle prend sa couleur.'],
    ['annexe-04', 'Vue du jardin', 'Restent les menuiseries et les abords.'],
  ],
  'batiment-en-pierre': [
    ['transformation-01', 'Avant travaux', 'La grange en pierre et brique, avant toute intervention.'],
    ['transformation-02', 'Isolation de la façade', 'L’isolant se pose avant le nouveau parement.'],
    ['transformation-03', 'Parement et pignon vitré', 'Pierre, oculus et porte en bois retrouvent la façade.'],
  ],
  'garage-et-piscine': [
    ['garage-piscine-05', 'Implantation et fouilles', 'Le terrassement se fait contre la maison.'],
    ['garage-piscine-06', 'Dalle coulée', 'Les évacuations sont prévues avant le béton.'],
    ['garage-piscine-07', 'Élévation en blocs', 'Le mur du garage monte en blocs, livrés sur palettes au pied du chantier.'],
    ['garage-piscine-08', 'Plage de piscine', 'Grands carreaux clairs et muret en pierre.'],
  ],
  'salle-de-bain-sous-toiture': [
    ['sanitaire-05', 'Baignoire sous pente', 'La place perdue sous le toit devient utile.'],
    ['sanitaire-08', 'Meuble en chêne', 'Le meuble suspendu laisse le sol dégagé.'],
    ['sanitaire-04', 'Douche terminée', 'Carrelage noir, bande de mosaïque et receveur blanc.'],
  ],
};

/** Fiche : le projet en deux ou trois phrases (texte du client et sujets des photos, rien d'autre ; un chantier en cours
 *  n'est jamais dit terminé). */
export const RECITS: Record<string, string> = {
  'annexe-bois-terrasse': 'Une annexe à toit plat ajoutée à la maison, tournée vers le jardin. Ses façades mêlent bardage en bois et panneaux gris ; de larges baies coulissantes ouvrent sur une terrasse en grands carreaux clairs. Les angles sont finis en bois clair, sous-face comprise.',
  'annexe-brique-foncee': 'Une annexe d’angle construite contre une maison existante. Le gros œuvre monte en blocs, une structure métallique porte les grandes ouvertures, puis vient le parement en brique foncée. Le gros œuvre est terminé ; les menuiseries restent à poser.',
  'maison-brique-baie-cintree': 'Une maison neuve aux façades en brique rouge-brun, montée à partir de pignons en blocs. La grande baie cintrée est coffrée et armée avant la brique ; l’entrée reçoit une porte double encadrée de pierre bleue. Menuiseries posées, les abords restent à faire.',
  'batiment-en-pierre': 'Une ancienne grange en pierre et brique, au départ entourée d’un jardin en friche. La façade est isolée puis reçoit un nouveau parement en pierre ; le pignon s’ouvre d’un grand vitrage et d’un oculus, une porte en bois ferme l’entrée. Restent les abords.',
  'abords-pierre-bleue': 'Des abords repris de la rue jusqu’aux portes. Côté rue, une allée pavée longe un muret en blocs noirs et ses jardinières ; devant l’entrée et le garage, marches, palier et pavage sont en pierre bleue.',
  'salle-de-bain-sous-toiture': 'Une salle de bain installée sous le toit, éclairée par des fenêtres de toit. La baignoire se glisse sous la pente avec un tablier en carrelage noir, la même mosaïque court dans la douche, et un meuble vasque en chêne suspendu dégage le sol.',
  'garage-et-piscine': 'Un garage bâti contre la maison et une piscine enterrée. Le chantier part de l’implantation et des fouilles, passe par les fondations et la dalle, puis l’élévation en blocs ; la piscine reçoit une plage en grands carreaux clairs bordée d’un muret en pierre.',
  'terrasses-et-allees': 'Plusieurs jardins, plusieurs matières : bois composite sur deux niveaux, grandes dalles grises contre un mur en gabions, terrasse dallée sous une pergola à lames. Allées et escaliers sont en pierre bleue, posés entre murets sur une membrane drainante.',
  'combles-amenages': 'Des combles transformés en étage habitable. Le palier ouvre sur une salle de bain à double vasque, avant la pose des sols.',
};

/** Travaux réalisés de chaque fiche : [poste, ce que le chantier en montre] (textes et sujets des photos seulement). */
export const TRAVAUX: Record<string, [string, string][]> = {
  'annexe-bois-terrasse': [['Toit plat', 'volume bas, sous-face en bois clair'], ['Bardage', 'bois et panneaux gris'], ['Baies coulissantes', 'ouvertes sur le jardin'], ['Terrasse', 'grands carreaux clairs']],
  'annexe-brique-foncee': [['Gros œuvre', 'murs en blocs contre la maison'], ['Structure métallique', 'un portique pour la grande ouverture'], ['Parement', 'brique foncée, volume d’angle compris']],
  'maison-brique-baie-cintree': [['Maçonnerie', 'pignons en blocs, façades en brique'], ['Arche', 'coffrée et armée avant la brique'], ['Baie cintrée', 'menuiseries posées'], ['Entrée', 'porte double, encadrement en pierre bleue']],
  'batiment-en-pierre': [['Isolation', 'sur la façade, avant le parement'], ['Parement', 'pierre'], ['Pignon', 'grand vitrage et oculus'], ['Porte', 'bois']],
  'abords-pierre-bleue': [['Pavage', 'pierre bleue devant le garage'], ['Marches et palier', 'pierre bleue devant l’entrée'], ['Muret', 'blocs noirs et jardinières côté rue']],
  'salle-de-bain-sous-toiture': [['Douche', 'carrelage noir et mosaïque'], ['Baignoire', 'sous la pente, tablier carrelé'], ['Meuble vasque', 'chêne, suspendu']],
  'garage-et-piscine': [['Fondations', 'poutres coffrées et ferraillées'], ['Dalle', 'béton, évacuations prévues'], ['Élévation', 'blocs'], ['Plage de piscine', 'grands carreaux, muret en pierre']],
  'terrasses-et-allees': [['Terrasses', 'bois composite ou grandes dalles'], ['Mur', 'gabions'], ['Allées et marches', 'pierre bleue sur membrane drainante']],
  'combles-amenages': [['Combles', 'transformés en étage habitable'], ['Salle de bain', 'double vasque, ouverte sur le palier']],
};

/** Service : chaque poste (texte exact de services[].inclus) relié aux chantiers qui le montrent. */
export const VUS: Record<string, Record<string, string[]>> = {
  'construction-neuve': {
    'Terrassement de petite envergure, nivellement': ['garage-et-piscine'],
    'Dalle en béton': ['garage-et-piscine'],
    'Maçonnerie en blocs, briques, pierre, pierre bleue': ['maison-brique-baie-cintree', 'annexe-brique-foncee'],
  },
  renovation: { 'Rénovation de grange ou de bâtiments anciens': ['batiment-en-pierre'], 'Transformations et aménagements': ['combles-amenages'] },
  extensions: { Annexes: ['annexe-bois-terrasse', 'annexe-brique-foncee'], Garages: ['garage-et-piscine'] },
  'toiture-facade': { 'Toiture plate, couverture EPDM': ['annexe-bois-terrasse'], Isolation: ['batiment-en-pierre'], 'Bardage bois ou Eternit': ['annexe-bois-terrasse'] },
  interieur: {
    'Pose et finitions de carrelage': ['salle-de-bain-sous-toiture'],
    'Salle de bain, douche italienne, sanitaires et WC': ['salle-de-bain-sous-toiture'],
    'Aménagement de grenier': ['combles-amenages'],
  },
  exterieur: {
    'Pavage et dallage': ['abords-pierre-bleue', 'terrasses-et-allees'],
    'Terrasse en pierre, klinkers ou bois': ['terrasses-et-allees'],
    'Murets et murs en gabion': ['terrasses-et-allees', 'abords-pierre-bleue'],
    'Abords de piscine': ['garage-et-piscine'],
  },
};

/** Capacités entrepreneuriales (garanties, BCE) qui couvrent chaque service. */
export const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['Gros œuvre', 'Entreprise générale'],
  renovation: ['Gros œuvre', 'Plafonnage, cimentage, chape', 'Menuiserie générale', 'Entreprise générale'],
  extensions: ['Gros œuvre', 'Toiture, étanchéité', 'Menuiserie et vitrerie'],
  'toiture-facade': ['Toiture, étanchéité', 'Menuiserie générale'],
  interieur: ['Plafonnage, cimentage, chape', 'Carrelage, marbre, pierre naturelle', 'Installation sanitaire', 'Finition'],
  exterieur: ['Gros œuvre', 'Carrelage, marbre, pierre naturelle'],
};

/** Déroulé des pages intérieures : mêmes faits que `methode`, redits sans recopier l'accueil. */
export const ETAPES_CHANTIER = [
  { titre: 'Échange', texte: 'Vous racontez le projet, nous vous conseillons.' },
  { titre: 'Devis', texte: 'Il est gratuit et détaillé.' },
  { titre: 'Chantier', texte: 'Le fondateur suit les travaux sur place.' },
].map((x) => ({ titre: fr(x.titre), texte: fr(x.texte) }));

/** Page service (jury 2, F1) : ce que comprend le service et les matériaux vus sur les chantiers du dossier
 *  (services[].inclus et sujets des photos ; aucun délai, aucun prix, aucun engagement absent du dossier). */
export const PRESENTATIONS: Record<string, string[]> = {
  'construction-neuve': [
    'Le chantier part du terrain : terrassement de petite envergure, nivellement et égouttage, puis la dalle en béton. Les murs montent en blocs, en brique, en pierre ou en pierre bleue ; l’ossature bois écologique est l’autre voie.',
    'Sur nos chantiers : des pignons en blocs habillés de brique rouge-brun, une grande arche coffrée et armée avant la brique, une porte d’entrée encadrée de pierre bleue, une dalle coulée avec ses évacuations.',
  ],
  renovation: [
    'Granges et bâtiments anciens repris, baies ouvertes dans les murs existants, pièces transformées.',
    'Sur nos chantiers : une grange en pierre et brique isolée par l’extérieur avant son nouveau parement en pierre, son pignon ouvert d’un grand vitrage et d’un oculus ; des combles devenus pièces à vivre, murs enduits et parquet posé.',
  ],
  extensions: [
    'Une annexe ou un garage bâti contre la maison existante, du gros œuvre aux façades.',
    'Sur nos chantiers : des murs en blocs et une structure métallique qui porte les grandes ouvertures, puis un parement en brique foncée ; ou un volume à toit plat bardé de bois et de panneaux gris, ouvert par des baies coulissantes sur une terrasse en grands carreaux clairs.',
  ],
  'toiture-facade': [
    'Toitures plates couvertes en EPDM, isolation, bardage en bois ou en Eternit.',
    'Sur nos chantiers : une façade de grange isolée avant son parement en pierre ; une annexe à toit plat, bardée de bois et de panneaux gris, avec une sous-face en bois clair.',
  ],
  interieur: [
    'Carrelage et finitions, cloisons, faux plafonds et enduit des plaques, isolation des murs et des sols, salle de bain et douche italienne, grenier, escalier en béton.',
    'Sur nos chantiers : une douche en carrelage noir avec une bande de mosaïque, une baignoire glissée sous la pente avec son tablier carrelé, un meuble vasque en chêne suspendu ; des combles enduits et parquetés.',
  ],
  exterieur: [
    'Pavage et dallage, terrasses en pierre, en klinkers ou en bois, murets et murs en gabions, abords de piscine, carport.',
    'Sur nos chantiers : de la pierre bleue devant l’entrée et le garage, une terrasse en bois composite sur deux niveaux, de grandes dalles grises contre un mur en gabions, une plage de piscine en grands carreaux clairs bordée d’un muret en pierre.',
  ],
};

/** Revue b (d13-06) : appel final de chaque page service. Titre et phrase propres au service, tirés de ce qu'il faut
 *  préparer pour ce type de travaux (même matière que la rubrique « Pour votre demande » de d15). Jamais de déroulé. */
export const APPEL_SERVICE: Record<string, { titre: string; phrase: string }> = Object.fromEntries(Object.entries({
  'construction-neuve': ['Un terrain, un projet de maison ?', 'Joignez les plans s’il y en a, quelques photos du terrain, l’accès possible pour les engins et la surface envisagée.'],
  renovation: ['Un bâtiment à transformer ?', 'Des photos de l’existant, l’âge approximatif du bâtiment et les pièces que vous voulez changer suffisent pour commencer.'],
  extensions: ['Une pièce en plus, un garage ?', 'Dites à quoi servira la pièce ou le garage, la place disponible au sol, et envoyez quelques photos de la façade concernée.'],
  'toiture-facade': ['Une toiture ou une façade à reprendre ?', 'Une photo de chaque façade ou de la toiture, sa surface approximative et les traces d’humidité visibles suffisent pour comprendre le problème.'],
  interieur: ['Une salle de bain, une pièce à refaire ?', 'Indiquez la pièce concernée, ses dimensions approximatives et le matériel déjà choisi ou non, avec quelques photos de l’état actuel.'],
  exterieur: ['Une terrasse, une allée, des abords ?', 'La surface approximative, la matière souhaitée (pierre, klinkers, bois), l’accès au jardin et des photos des lieux suffisent pour préparer le devis.'],
}).map(([k, [titre, phrase]]) => [k, { titre: fr(titre), phrase: fr(phrase) }]));
