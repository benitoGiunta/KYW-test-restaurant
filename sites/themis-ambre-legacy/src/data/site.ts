// Contenu factuel : data/avocats/themis-ambre/ (donnees.json, dossier.md, site-actuel/textes). Rien d'inventé.
import generales from './textes/conditions-generales.txt?raw';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p;

/** Typographie française : apostrophe courbe et insécables. */
export const typo = (s: string) =>
  s.replace(/'/g, '’').replace(/ ([:;?!€%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/ – /g, ', ');

export const cabinet = {
  nom: 'Themisambre',
  forme: 'SRL',
  rue: 'Avenue Reine Astrid 4',
  ville: '5000 Namur',
  reperes: 'au cœur de Namur, à proximité du Palais de justice, du Parlement wallon et de la Citadelle',
  tel: '081 73 15 15',
  telHref: 'tel:+3281731515',
  fax: '081 73 15 94',
  mail: 'info@themisambre.be',
  bce: '0508.659.288',
  siege: 'Allée des Alouettes 4, 5101 Erpent',
  plan: 'https://www.openstreetmap.org/?mlat=50.4621364&mlon=4.8580770#map=18/50.46214/4.85808',
  reseaux: [
    ['LinkedIn', 'https://be.linkedin.com/company/themisambre'],
    ['Facebook', 'https://www.facebook.com/themisambre/'],
    ['Twitter', 'https://twitter.com/themisambre'],
  ],
};

export const nav = [
  ['cabinet/', 'Le cabinet'],
  ['cabinet/domaines/', 'Domaines'],
  ['mediation/', 'Médiation'],
  ['cabinet/honoraires/', 'Honoraires'],
  ['contact/', 'Contact'],
];

export const cabinetNav = [
  ['cabinet/', 'Présentation'],
  ['cabinet/equipe/', 'L’équipe'],
  ['cabinet/domaines/', 'Domaines'],
  ['cabinet/honoraires/', 'Honoraires'],
  ['cabinet/conditions-generales/', 'Conditions générales'],
  ['cabinet/informations-legales/', 'Informations légales'],
  ['cabinet/deontologie/', 'Déontologie'],
];

export const domaines = [
  { id: 'societes', nom: 'Droit des sociétés et des entreprises', page: 'droit-civil-et-entreprises/',
    texte: "Themisambre accompagne votre entreprise ou votre société, quelle que soit sa forme, dans les démarches administratives et les difficultés. Le cabinet s'appuie notamment sur le mandat de curateur de faillite et sur le conseil lors de procédures de redressement judiciaire.", avec: '' },
  { id: 'civil', nom: 'Droit civil', page: 'droit-civil-et-entreprises/',
    texte: 'Le droit civil concerne les rapports entre particuliers : le droit des personnes, de la famille, des biens, des obligations et des contrats spéciaux.', avec: 'Me Raphaël Canvat (droit civil et commercial)' },
  { id: 'famille', nom: 'Droit de la famille', page: 'droit-famille-et-personnes/',
    texte: 'Dans ses aspects personnels, il règle notamment le mariage, la parenté, la filiation et les adoptions. Dans ses aspects patrimoniaux, il concerne les régimes matrimoniaux et les successions, auxquelles se rattachent les libéralités.', avec: '' },
  { id: 'penal', nom: 'Droit pénal', page: '',
    texte: 'Le droit pénal concerne le rapport entre la société et l’individu. Il détermine les infractions et prévoit la réaction de la société : les sanctions et les peines.', avec: '' },
  { id: 'intellectuel', nom: 'Droits intellectuels', page: '',
    texte: 'Ils protègent des créations intellectuelles immatérielles : le droit d’auteur, les brevets et les marques.', avec: 'Me Raphaël Canvat' },
  { id: 'etrangers', nom: 'Droit des étrangers', page: '', texte: "Avec les droits intellectuels, c’est l’une des disciplines plus récentes vers lesquelles le cabinet est tourné.", avec: '' },
  { id: 'mediation', nom: 'Médiation', page: 'mediation/',
    texte: 'Un processus volontaire de règlement des conflits, en matière civile et commerciale.', avec: 'Me Isabelle Sohet, médiatrice agréée' },
];

export const litiges = [
  'Litiges familiaux', 'Litiges locatifs', 'Surendettement', 'Récupération de créance',
  'Défense pénale', 'Roulage', 'Réparation de préjudice corporel', 'Litiges entre associés',
];

export const avocats = [
  {
    nom: 'Me Isabelle Sohet', titre: 'Avocate, gérante', photo: 'isabelle-sohet', w: 404, h: 476,
    barreau: 'Ordre des avocats du barreau de Namur', mail: 'i.sohet@avocat.be',
    faits: [
      ['Médiation', 'Médiatrice agréée en matière civile et commerciale par la Commission fédérale de médiation'],
      ['Formation', 'Licence en droit, UCLouvain, 1982. Candidature en philosophie, UCLouvain, 1980'],
    ],
  },
  {
    nom: 'Me Raphaël Canvat', titre: 'Avocat', photo: 'raphael-canvat', w: 581, h: 860,
    barreau: '', mail: 'r.canvat@themisambre.be',
    faits: [
      ['Matières', 'Droit civil et commercial, droits intellectuels'],
      ['Serment', 'Prêté le 9 octobre 2020'],
      ['Formation', 'Master en droit, UCLouvain, 2020. Bachelier en droit, UNamur, 2017. Masters en littérature, Stanford (2014) et Miami University (2012). Bachelier en philosophie, ULB, 2010'],
      ['Parcours', 'Recherche et enseignement en philosophie et en littérature comparée aux États-Unis, puis une réorientation vers le droit en 2014'],
      ['Langues', 'Français (langue maternelle), anglais (niveau quasi natif), allemand et néerlandais (lecture), italien et espagnol (débutant), latin et grec'],
    ],
  },
];

export const secretaire = { nom: 'Coralie Metzler', titre: 'Secrétaire juridique et collaboratrice (non avocate)', photo: 'coralie-metzler', w: 435, h: 528 };

/* Textes du cabinet rendus en blocs : titres, listes, paragraphes. */
export type Bloc = { t: 'h2' | 'h3' | 'p'; s: string };
const nettoie = (s: string) =>
  typo(s.replace(/\s*\(compte honoraires[^)]*\)/, '').replace(/ +([.,])/g, '$1').replace(/\s{2,}/g, ' ').trim());

export const blocs = (brut: string): Bloc[] =>
  brut.split('\n').map((l) => l.trim()).filter(Boolean).slice(1).map((l) => {
    if (/^4\.\d+/.test(l)) return { t: 'h3' as const, s: nettoie(l) };
    if (l.length < 70 && !/[.:;,€]$/.test(l) && /^[A-ZÉ]/.test(l)) return { t: 'h2' as const, s: nettoie(l) };
    return { t: 'p' as const, s: nettoie(l) };
  });

export const conditions = blocs(generales);
/** Section « Mode de calcul des frais et honoraires » complète (barème repris en entier). */
export const bareme = (() => {
  const i = conditions.findIndex((b) => b.s.startsWith('Mode de calcul'));
  return conditions.slice(i);
})();
