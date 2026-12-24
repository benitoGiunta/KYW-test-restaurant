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
