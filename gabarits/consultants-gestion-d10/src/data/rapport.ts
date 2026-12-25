// d10 : ordre et numérotation des sections du rapport, et repères rédigés (sans aucun fait sur le cabinet).
import { expertise, transactions } from './metier';
import { fr } from '../lib/fr';
import type { Expertise } from './metier';

const liste = (ids: string[]) => ids.map((id) => expertise(id)).filter((x): x is Expertise => Boolean(x));
export const conseil = liste(['conseil-financier-strategique', 'evaluation', 'montage-financier', 'reporting']);
export const operations = liste(['cession', 'acquisition', 'transmission-familiale', 'levee-de-fonds']);
export const numero = (id: string) => {
  const i = conseil.findIndex((x) => x.id === id);
  if (i >= 0) return String(i + 1);
  const j = operations.findIndex((x) => x.id === id);
  return j >= 0 ? `5.${j + 1}` : '';
};

// Comptes du registre, calculés au build, dans l'ordre décroissant.
export const parType = Object.entries(transactions.reduce<Record<string, number>>((s, t) => ({ ...s, [t.operation]: (s[t.operation] ?? 0) + 1 }), {}))
  .sort((a, b) => b[1] - a[1]);

export const publication = <T extends { titre: string }>(ressources: T[], mot: string) => ressources.find((r) => r.titre.includes(mot)) ?? null;
export const annee = (date: string | null) => date?.match(/\d{4}/)?.[0] ?? null;

// Ligne du sommaire des expertises : reformulation de ce que couvre chaque section.
export const lignes: Record<string, string> = Object.fromEntries(Object.entries({
  'conseil-financier-strategique': 'Un appui à la direction et au conseil d’administration, pour la gestion de tous les jours comme pour les opérations qui touchent au bilan.',
  evaluation: 'Ce que vaut l’entreprise, ou l’une de ses branches, et sur quelles méthodes repose ce chiffre.',
  'montage-financier': 'Les hypothèses mises en tableaux : projet d’investissement, faisabilité, dossier à présenter aux financeurs.',
  reporting: 'Les chiffres que la direction suit, mis en forme pour être lus d’une période à l’autre.',
  cession: 'Vendre : préparer l’entreprise, trouver des repreneurs, négocier et signer.',
  acquisition: 'Reprendre : définir la cible, l’évaluer, la financer et conclure.',
  'transmission-familiale': 'Passer le relais à la génération suivante, côté entreprise comme côté famille.',
  'levee-de-fonds': 'Faire entrer de nouveaux capitaux pour financer la suite du développement.',
}).map(([k, v]) => [k, fr(v)]));

export const reperes: Record<string, { titre: string; texte: string[] }> = Object.fromEntries(Object.entries({
  cession: ['Avant de mettre en vente', ['Une vente se prépare en amont. La façon dont l’entreprise est organisée, la place qu’y tient son dirigeant et la clarté de ses comptes comptent pour un repreneur ; les regarder tôt laisse le temps d’agir.', 'Dans votre demande, dites ce que vous envisagez de céder, en tout ou en partie, et le rôle que vous souhaitez garder ensuite.']],
  acquisition: ['Avant de chercher une cible', ['Précisez d’abord ce que vous visez : un métier, une taille, un territoire, et la place que vous comptez y occuper. Les cibles se comparent ensuite à ce cahier des charges, avant toute offre.', 'Dans votre demande, décrivez votre entreprise actuelle ou votre parcours, puis le rapprochement que vous avez en tête, même s’il reste vague.']],
  'transmission-familiale': ['Avant d’en parler en famille', ['Céder à la génération suivante touche à la fois à l’entreprise, au patrimoine et aux relations entre proches. Le successeur se prépare, le cédant organise son retrait, puis le montage se choisit : vente, donation ou les deux.', 'Les attentes de chacun gagnent à être dites tôt : qui reprend, qui se retire, et à quel rythme. Les enfants qui ne reprennent pas sont eux aussi concernés, et la question de l’équilibre entre héritiers mérite d’être posée dès le début.', 'Dans votre demande, indiquez qui pourrait reprendre, ce que vous aimeriez conserver et ce qui vous retient encore de lancer la démarche.']],
  'levee-de-fonds': ['Avant de rencontrer des investisseurs', ['Un investisseur se forge son opinion sur des pièces : une analyse de l’entreprise, une évaluation et une présentation du projet. Les réunir d’abord évite de découvrir un point faible en pleine négociation.', 'Dans votre demande, dites à quoi serviront les fonds, ce que vous êtes prêt à ouvrir du capital et le type de partenaire que vous cherchez.']],
  'conseil-financier-strategique': ['La question à poser en premier', ['Quelle décision devez-vous prendre, et qui la prend avec vous ? Qu’il s’agisse d’un partenariat, d’une scission, d’un investissement ou d’un refinancement, le travail part de cette décision et des chiffres qui l’éclairent.', 'Une demande de proposition peut tenir en quelques lignes : l’entreprise, la décision envisagée et ce qui vous manque aujourd’hui pour trancher.']],
  evaluation: ['Ce qui entre dans une valeur', ['Aucune formule ne suffit à elle seule. La rentabilité, les perspectives, les actifs et ce qu’un acquéreur accepterait de payer pèsent tous dans la balance. En croisant plusieurs approches, on obtient une fourchette argumentée, qui sert d’appui à la négociation.', 'Indiquez dans votre demande à quoi servira l’évaluation : vendre, reprendre, ouvrir le capital ou mettre des associés d’accord.']],
  'montage-financier': ['Ce que le modèle doit montrer', ['Un modèle relie des hypothèses à des conséquences : ce que le projet demande, ce qu’il rapporte et comment il se finance. Il doit rester lisible par la personne qui décide comme par celle qui prête ou investit.', 'Précisez dans votre demande le projet concerné : investissement, refinancement, levée de fonds ou rachat d’une entreprise.']],
  reporting: ['Ce qu’un tableau de bord doit dire', ['Un bon reporting répond aux questions que la direction se pose réellement, avec des chiffres que chacun comprend de la même manière d’une période à l’autre. Le reste peut attendre.', 'Décrivez dans votre demande les chiffres que vous suivez déjà et les décisions que vous aimeriez mieux étayer.']],
}).map(([k, [titre, texte]]) => [k, { titre: fr(titre as string), texte: (texte as string[]).map((t) => fr(t)) }]));

// Pages intérieures (06b). Champ d'une section de conseil : le résumé du dossier découpé en rubriques (rien d'ajouté).
export const champ: Record<string, { titre: string; items: string[] }[]> = Object.fromEntries(Object.entries({
  'conseil-financier-strategique': [
    ['Pour qui', ['le conseil d’administration', 'le CEO', 'le CFO']],
    ['Gestion courante', ['reporting périodique', 'diagnostic spécifique']],
    ['Haut de bilan', ['partenariat', 'scission', 'acquisition', 'investissement', 'ouverture du capital', 'refinancement']],
  ],
  evaluation: [
    ['Objet', ['l’entreprise entière', 'une branche d’activités']],
    ['Méthodes', ['choisies selon l’entreprise et la question posée']],
  ],
  'montage-financier': [
    ['Modèles', ['business plan', 'projets d’investissement', 'opportunité et faisabilité']],
    ['Dossiers', ['refinancement', 'levée de fonds', 'rachat d’entreprise']],
  ],
  reporting: [
    ['Systèmes', ['conception', 'mise en place', 'reporting financier']],
    ['Suivi', ['tableaux de bord de gestion', 'reportings périodiques']],
  ],
}).map(([k, v]) => [k, (v as [string, string[]][]).map(([titre, items]) => ({ titre: fr(titre), items: items.map((i) => fr(i)) }))]));

// Où une section de conseil revient dans le déroulé d'une transaction : l'étape citée doit figurer dans le déroulé (filtré au rendu).
export const appuis: Record<string, { id: string; etape: string }[]> = {
  'conseil-financier-strategique': [{ id: 'cession', etape: 'réflexion stratégique' }],
  evaluation: [{ id: 'cession', etape: 'valorisation' }, { id: 'acquisition', etape: 'pré-évaluation' }, { id: 'acquisition', etape: 'valorisation de la cible' }, { id: 'levee-de-fonds', etape: 'évaluation' }],
  'montage-financier': [{ id: 'levee-de-fonds', etape: 'business plan' }, { id: 'acquisition', etape: 'financement' }, { id: 'transmission-familiale', etape: 'montage fiscal et financier' }],
  reporting: [{ id: 'conseil-financier-strategique', etape: 'reporting périodique' }],
};

// Les quatre temps d'un dossier de transaction (titres de la méthode du cabinet ; textes rédigés par type, sans durée ni livrable).
export const tempsDossier: Record<string, Record<'reflexion' | 'preparation' | 'action' | 'bouclage', string>> = Object.fromEntries(Object.entries({
  cession: {
    reflexion: 'Vendre tout ou partie, à un tiers ou à l’équipe déjà en place : le choix du repreneur change la manière de préparer le dossier.',
    preparation: 'Le diagnostic pré-cession repère ce qui freinerait un repreneur ; la valorisation et les documents de présentation lui donnent de quoi juger.',
    action: 'Recherche des acquéreurs, premiers contacts, négociation : le cabinet organise et coordonne l’ensemble du processus, jusqu’aux conventions.',
    bouclage: 'La signature des conventions de cession clôt le dossier.',
  },
  acquisition: {
    reflexion: 'Reprendre seul ou à plusieurs, avec quels moyens propres : la réponse oriente le ciblage autant que le financement à réunir.',
    preparation: 'Le profil recherché devient une liste de cibles ; chacune reçoit une première évaluation avant le moindre contact.',
    action: 'Contacts, valorisation de la cible retenue, plan de financement et négociation se suivent dans un même processus, mené jusqu’aux conventions.',
    bouclage: 'Les conventions signées, l’entreprise reprise change de mains.',
  },
  'transmission-familiale': {
    reflexion: 'Avant les chiffres, un projet partagé : ce que le cédant souhaite transmettre et ce que le successeur se voit reprendre.',
    preparation: 'Trois calendriers se posent côte à côte : le retrait du cédant, la montée en responsabilité du successeur, l’organisation de l’entreprise pendant le relais.',
    action: 'La médiation familiale accompagne les échanges entre proches ; le montage fiscal et financier fixe la forme du passage.',
    bouclage: 'Les actes signés, le relais est passé.',
  },
  'levee-de-fonds': {
    reflexion: 'Le montant visé découle du projet de développement : il se chiffre avant de se négocier.',
    preparation: 'Le business plan chiffre le développement ; l’évaluation donne la base de discussion sur la part du capital offerte.',
    action: 'La recherche de fonds et de partenaires débouche sur une série de présentations, le roadshow, puis sur la négociation des conditions d’entrée.',
    bouclage: 'Les conventions signées, les fonds entrent au capital.',
  },
}).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([t, s]) => [t, fr(s)]))])) as never;

// Publications du cabinet rattachées à une fiche : titre cité seulement s'il n'est pas déjà à l'accueil, sinon sujet reformulé.
export const publicationsDe: Record<string, { mot: string; citer: boolean; sujet: string }[]> = {
  cession: [{ mot: 'MBO', citer: true, sujet: 'le rachat par des membres du personnel, vu du côté du cédant' }],
  acquisition: [{ mot: 'sourcer', citer: true, sujet: 'la recherche d’une entreprise à reprendre' }, { mot: 'invests', citer: false, sujet: 'le financement d’une reprise par les invests régionaux' }],
  evaluation: [{ mot: 'Valorisation', citer: false, sujet: 'la méthode des multiples appliquée aux PME, et la rareté des multiples fiables relevés dans leurs transactions' }],
  'montage-financier': [{ mot: 'invests', citer: false, sujet: 'le financement d’une reprise par les invests régionaux' }],
  'levee-de-fonds': [{ mot: 'invests', citer: false, sujet: 'le financement d’une entreprise par les invests régionaux' }],
};

// Final 3 : listes « Ce que vous recevez » et « À réunir » retirées (le cahier veut les sections de conseil courtes, sans
// livrable). Le stylo rouge souligne une phrase du repère (`cible`, sous-chaîne de reperes[id].texte[0]) et la note de
// marge la commente : relecture du résumé publié ou conseil pour la demande, sans donnée nouvelle.
export const annotation: Record<string, { cible: string; note: string }> = Object.fromEntries(Object.entries({
  'conseil-financier-strategique': { cible: 'part de cette décision', note: 'Ici le cabinet travaille aux côtés de la direction et du conseil d’administration, dans la gestion courante, et pas seulement le jour d’une opération.' },
  evaluation: { cible: 'une fourchette argumentée', note: 'La valeur vient avec son raisonnement : de quoi la défendre devant un acquéreur, un associé ou un financeur.' },
  'montage-financier': { cible: 'rester lisible', note: 'Le dossier remis aux financeurs doit tenir seul, sans le cabinet pour l’expliquer.' },
  reporting: { cible: 'que chacun comprend', note: 'Joignez à la demande les tableaux que la direction suit aujourd’hui, même incomplets : le travail part de ces chiffres.' },
}).map(([id, v]) => [id, { cible: fr(v.cible), note: fr(v.note) }]));

// Final 3 : mot de la fiche de conseil, en grand et entouré dans la note 1 (mot tiré de sa ligne de sommaire ou de son repère).
export const motFiche: Record<string, string> = {
  'conseil-financier-strategique': 'décision',
  evaluation: 'valeur',
  'montage-financier': 'modèle',
  reporting: 'chiffres',
};
