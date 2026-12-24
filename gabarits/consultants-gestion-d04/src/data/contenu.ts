// d04 « La main passe » : voix de la direction et paires cédant → repreneur.
// Les noms et les verbes sont copiés de references[].resultat et references[].intervention (donnees.json) ;
// rien d'autre n'est affirmé sur les personnes.
import { frProfond } from '../lib/fr';

export interface Passation {
  ref: string;              // id de references[] (secteur, ancre d'étude de cas)
  entreprise: string;
  cede: string[];           // noms entiers, un par ligne
  roleCede: string;         // intitulé de colonne
  verbe: string;            // le témoin : verbe de la source
  reprend: string[];
  roleReprend: string;
  precision: string | null; // nuance de la source (le cédant reste, le rôle exact)
}

export const passations: Passation[] = frProfond([
  { ref: 'omega-group', entreprise: 'Omega Group', cede: ['Petros Ioannou'], roleCede: 'Transmet', verbe: 'transmet les rênes à', reprend: ['Jérémy Busiau'], roleReprend: 'Reprend',
    precision: 'Dans ce Management Buy-Out, Petros Ioannou accompagnera les premières étapes aux côtés de Jérémy Busiau.' },
  { ref: 'entreprises-denis', entreprise: 'Entreprises Denis', cede: ['Fabrice Nibus'], roleCede: 'Transmet', verbe: 'passe la main à', reprend: ['Jérémy Monciaux'], roleReprend: 'Reprend',
    precision: 'Jérémy Monciaux prend la direction opérationnelle de Denis.' },
  { ref: 'yvelec', entreprise: 'Yvelec', cede: ['Yves Dauginet'], roleCede: 'A fondé', verbe: 'reprise par', reprend: ['Benoît Fabry', 'Jan Van der Beke'], roleReprend: 'Reprennent',
    precision: 'Yves Dauginet restera activement impliqué pour transmettre son expertise et accompagner les équipes.' },
  { ref: 'synaco', entreprise: 'Synaco', cede: ['Pascale Azzam'], roleCede: 'Cède', verbe: 'reprise par', reprend: ['Geoffroy Dieu', 'Raphaël Mirgaux'], roleReprend: 'Reprennent',
    precision: null },
  { ref: 'fidusud', entreprise: 'Fidusud', cede: ['Famille Legrain'], roleCede: 'Cède', verbe: 'cession à', reprend: ['Thomas Decamps'], roleReprend: 'À la direction opérationnelle',
    precision: 'Thomas Decamps prend la direction opérationnelle de Fidusud.' },
]);

export const voix = frProfond({
  h1: 'Transmission d’entreprise à Namur : céder, reprendre',
  sousTitre: 'Closing accompagne cédants et repreneurs de PME jusqu’au bouclage de l’opération.',
  entretien: 'Demander un entretien',
  passationsTitre: 'Cinq entreprises, de main en main',
  situationsTitre: 'De quel côté de la table êtes-vous ?',
  situations: [
    { id: 'cession', titre: 'Vous cédez', texte: 'Vendre une entreprise, c’est préparer le dossier, trouver les bons acquéreurs, puis tenir la négociation jusqu’aux conventions.' },
    { id: 'acquisition', titre: 'Vous reprenez', texte: 'Une reprise commence par un profil de cible. Viennent ensuite les prises de contact, l’évaluation et le financement.' },
    { id: 'transmission-familiale', titre: 'La relève est dans la famille', texte: 'Il faut accorder trois calendriers : celui du cédant, celui du successeur et celui de l’entreprise.' },
  ],
  autresTitre: 'D’autres opérations, un même passage',
  equipeTitre: 'Ceux qui tiennent le relais',
  invitation: 'Votre entreprise passera de main en main : parlons-en',
  invitationTexte: 'Projet mûri ou première réflexion : le premier entretien est sans engagement.',
});

// Texte propre à chaque fiche (voix de la direction ; matière générique d'exemples.json, sans aucun fait).
export const fiches: Record<string, string> = frProfond({
  cession: 'Une cession se prépare avant d’être annoncée. L’organisation, la place du dirigeant et la lisibilité des comptes pèsent sur l’intérêt des repreneurs : mieux vaut les regarder tôt.',
  acquisition: 'Reprendre commence par dire ce que l’on cherche : un secteur, une taille, une région, le rôle que l’on veut jouer. Les cibles se choisissent ensuite, avant toute offre.',
  'transmission-familiale': 'Transmettre à un enfant mêle l’entreprise, le patrimoine et la famille. Il faut préparer le successeur, organiser le retrait du cédant et choisir un montage adapté : vente, donation ou les deux.',
  'levee-de-fonds': 'Ouvrir son capital ou se refinancer, c’est aussi choisir avec qui l’on continue. Le dossier doit dire clairement ce que les fonds permettront.',
  'conseil-financier-strategique': 'Ces missions accompagnent la direction dans la gestion courante comme dans les grandes décisions de haut de bilan.',
  evaluation: 'La valeur d’une entreprise ne sort pas d’une formule unique : rentabilité, perspectives, actifs et attentes d’un acquéreur se croisent. Le résultat est une fourchette argumentée, base de la négociation.',
  'montage-financier': 'Un projet chiffré permet de parler aux banques et aux investisseurs avec les mêmes chiffres que vous.',
  reporting: 'Des tableaux de bord réguliers permettent de décider sur des chiffres à jour, et préparent aussi le jour où un tiers les lira.',
});

export const methodeTextes: string[] = frProfond([
  'Un premier échange, à votre rythme : où vous en êtes, ce que vous attendez.',
  'Clarifier ce que vous voulez céder ou reprendre, avec qui, à quel moment. Cette réflexion fixe le cap.',
  'Rassembler ce qu’un acquéreur ou un investisseur voudra comprendre : analyse, valorisation, documents de présentation.',
  'Les contacts, les échanges et les négociations. Avocats, comptables et banques avancent au même rythme.',
  'La signature des conventions, puis le passage effectif des clés.',
]);

export const questions: { q: string; r: string }[] = frProfond([
  { q: 'À quoi sert un premier échange ?', r: 'À comprendre votre projet, l’endroit où vous en êtes et ce que vous attendez d’un accompagnement. Vous en sortez avec une vue plus claire des étapes possibles.' },
  { q: 'Quand faut-il y penser ?', r: 'Bien avant la vente : plus la réflexion commence tôt, plus il reste de marge pour corriger ce qui peut l’être.' },
]);

// Phase 2b : le témoin des pages intérieures (verbe posé sur la ligne de partage, à la jonction).
// Études de cas : verbe de la source (titre ou intervention de references[]) ; les cinq passations reprennent le leur.
export const temoins = frProfond({
  expertises: 'soutenues par',
  fiche: 'la main passe',
  cabinet: 'tiennent le relais',
  contact: 'à vous la parole',
  proposition: 'en confiance',
  perdu: 'par ici',
  cas: {
    'r-medic': 'ouvre son capital à',
    'si-hbel-stassart': 'rejoint le groupe',
    houppe: 'ouvre son capital',
    solidfog: 'unit ses forces à',
  } as Record<string, string>,
});

// Périmètre des expertises sans déroulé : le résumé de la source découpé en items (mêmes mots).
export const perimetres: Record<string, { tete: string | null; items: string[] }> = frProfond({
  'conseil-financier-strategique': { tete: 'Support du Board, CEO, CFO :', items: [
    'gestion financière courante : reporting périodique, diagnostic spécifique ;',
    'opérations de « haut de bilan » : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement.',
  ] },
  'montage-financier': { tete: null, items: [
    'Business plan',
    'Modélisation de projets d’investissement',
    'Analyse d’opportunité ou de faisabilité',
    'Dossier de (re)financement, de levée de fonds, de rachat d’entreprise',
  ] },
  reporting: { tete: null, items: [
    'Design et implémentation de systèmes de reporting financier',
    'Tableaux de bord de gestion',
    'Préparation de reportings périodiques',
  ] },
});

// Expertises voisines : le lien est tiré du résumé ou du déroulé de la source (aucun fait ajouté).
export const voisines: Record<string, { id: string; pourquoi: string }[]> = frProfond({
  cession: [
    { id: 'evaluation', pourquoi: 'La valorisation fait partie de la préparation.' },
    { id: 'transmission-familiale', pourquoi: 'Quand le repreneur est un enfant de la famille.' },
  ],
  acquisition: [
    { id: 'evaluation', pourquoi: 'La valorisation de la cible fait partie de l’action.' },
    { id: 'montage-financier', pourquoi: 'Le financement du rachat demande un dossier chiffré.' },
  ],
  'transmission-familiale': [
    { id: 'evaluation', pourquoi: 'Vente, donation ou succession partent d’une valeur.' },
    { id: 'cession', pourquoi: 'Quand la relève n’est pas dans la famille.' },
  ],
  'levee-de-fonds': [
    { id: 'montage-financier', pourquoi: 'Le business plan ouvre la préparation.' },
    { id: 'evaluation', pourquoi: 'L’évaluation fait partie du dossier de présentation.' },
  ],
  'conseil-financier-strategique': [
    { id: 'reporting', pourquoi: 'Le reporting périodique est la part courante de ces missions.' },
    { id: 'acquisition', pourquoi: 'Une acquisition compte parmi les opérations de haut de bilan.' },
    { id: 'levee-de-fonds', pourquoi: 'L’ouverture du capital et le refinancement aussi.' },
  ],
  evaluation: [
    { id: 'cession', pourquoi: 'Avant de vendre : une fourchette pour négocier.' },
    { id: 'acquisition', pourquoi: 'Avant d’acheter : la valeur de la cible.' },
    { id: 'transmission-familiale', pourquoi: 'Avant de transmettre : une base pour la famille.' },
  ],
  'montage-financier': [
    { id: 'levee-de-fonds', pourquoi: 'Le dossier de levée de fonds en fait partie.' },
    { id: 'acquisition', pourquoi: 'Comme le dossier de rachat d’entreprise.' },
  ],
  reporting: [
    { id: 'conseil-financier-strategique', pourquoi: 'Les reportings périodiques de la direction s’y préparent.' },
    { id: 'montage-financier', pourquoi: 'Les mêmes chiffres nourrissent le business plan.' },
  ],
});

// Publication du cabinet liée à une expertise (date de ressources[], qui l'identifie sans dépendre de la typographie du titre).
export const lectures: Record<string, string[]> = {
  cession: ['2020-11-04'],
  acquisition: ['2019-09-26', '2025-11-19'],
  'levee-de-fonds': ['2025-11-19'],
  'montage-financier': ['2025-11-19'],
  evaluation: ['2019-02-10'],
};
