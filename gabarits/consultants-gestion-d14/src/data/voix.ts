// Textes rédigés du gabarit (ton institutionnel, aucun fait sur le client). Matière générique : exemples.json.
import { fr } from '../lib/fr';

export const reperes: Record<string, string> = {
  cession: fr('Une vente se prépare avant d’être annoncée. Organisation, place du dirigeant, lisibilité des comptes : chacun de ces points pèse sur l’intérêt d’un repreneur, et se corrige mieux avec du recul.'),
  acquisition: fr('Avant de chercher, il faut savoir quoi chercher : un secteur, une taille, une région, le rôle que vous voulez y tenir. Les cibles sont ensuite identifiées, puis examinées une à une avant toute offre.'),
  'transmission-familiale': fr('Transmettre à un enfant touche à la fois l’entreprise, le patrimoine et la famille. Il s’agit de préparer la relève, d’organiser le retrait du cédant et de choisir le montage : vente, donation ou les deux.'),
  'levee-de-fonds': fr('Un investisseur se forge une opinion sur des pièces : une analyse de l’entreprise, une valorisation, un dossier de présentation. Plus le dossier est clair, moins la négociation réserve de surprises.'),
  'conseil-financier-strategique': fr('Une décision de haut de bilan se prépare avec des chiffres lisibles : ce que l’entreprise gagne, ce qu’elle doit, ce qu’elle peut porter. Le conseil met ces éléments sur la table avant que la direction ne tranche.'),
  evaluation: fr('La valeur d’une entreprise ne sort pas d’une formule unique. Elle tient à sa rentabilité, à ses perspectives, à ses actifs et à ce qu’un acquéreur accepte de payer. Plusieurs approches se croisent pour fonder une fourchette argumentée.'),
  'montage-financier': fr('Un modèle financier relie les hypothèses d’un projet à leurs conséquences : trésorerie, endettement, besoin de fonds. Il se discute hypothèse par hypothèse avant d’être présenté à une banque ou à un investisseur.'),
  reporting: fr('Un tableau de bord utile tient en peu d’indicateurs, suivis à rythme fixe et lus sans traduction par la direction. Il se construit à partir des décisions à prendre, pas des données disponibles.'),
};

/** Second repère des fiches qui ont un déroulé mais peu d'opérations. */
export const nuances: Record<string, string> = {
  acquisition: fr('Une offre engage. Elle s’appuie sur une valorisation de la cible et sur un financement dont les grandes lignes sont posées ; les conventions fixent ensuite ce qui a été négocié.'),
  'transmission-familiale': fr('Le successeur a besoin de temps pour prendre sa place, et le cédant pour quitter la sienne.'),
  'levee-de-fonds': fr('Ouvrir son capital, c’est aussi choisir un partenaire. Le montant compte, comme la place que l’investisseur attend dans les décisions et l’horizon qu’il se donne.'),
};

/** Une phrase par temps de la méthode, dans l'ordre des cinq titres. */
export const temps: string[] = [
  fr('Un échange pour situer votre projet, qu’il soit à peine esquissé ou déjà engagé.'),
  fr('Vous précisez ce que vous voulez céder, reprendre ou financer, et ce que vous en attendez pour vous et pour l’entreprise.'),
  fr('Analyse de l’entreprise, valorisation, documents de présentation.'),
  fr('Contacts, échanges, négociations : les avocats, les comptables et les banques avancent au même rythme.'),
  fr('La signature des conventions conclut le projet. C’est le « closing ».'),
];

export const familleVoix: Record<string, string> = {
  Transactions: fr('Céder, reprendre, transmettre, ouvrir le capital.'),
  'Conseil financier': fr('Chiffrer, modéliser, suivre les décisions.'),
};

/** Révision 2 : ce qu'une fiche dit concrètement (pièces à réunir, ce que la mission produit, points d'attention).
 *  « obtenir » reprend le résumé ou le déroulé de donnees.json ; durée et livrables chiffrés : null au dossier. */
export const concret: Record<string, { reunir: string[]; obtenir: string; attention: string[]; voir: { id: string; texte: string } }> = {
  'transmission-familiale': {
    reunir: ['Les statuts et la répartition actuelle des parts.', 'Les comptes annuels récents et la situation de trésorerie.', 'Le rôle que le cédant souhaite garder après la transmission, et à quel moment il le quitte.'],
    obtenir: 'Un planning pour le cédant, pour le successeur et pour l’entreprise, puis le montage fiscal et financier qui organise la vente, la donation ou la succession.',
    attention: ['Fixer tard le calendrier du retrait : le successeur prend sa place moins vite que prévu.', 'Régler le montage avant la gouvernance : qui décide, et à partir de quand.'],
    voir: { id: 'cession', texte: 'Si la relève ne vient pas de la famille : la cession.' },
  },
  'conseil-financier-strategique': {
    reunir: ['Les comptes et les reportings récents.', 'La structure de l’endettement et du capital.', 'Le projet en discussion : partenariat, acquisition, investissement, ouverture du capital ou refinancement.'],
    obtenir: 'Un appui au conseil d’administration, au CEO et au CFO : reporting périodique, diagnostic spécifique, préparation des opérations de haut de bilan.',
    attention: ['Décider d’une opération de haut de bilan sans mesurer ce que l’entreprise peut porter.', 'Ouvrir le capital sans avoir précisé la place laissée au nouvel associé.'],
    voir: { id: 'montage-financier', texte: 'Pour chiffrer un projet avant de le présenter : le montage financier.' },
  },
  evaluation: {
    reunir: ['Les comptes annuels des derniers exercices et une situation intermédiaire de l’année en cours.', 'La liste des actifs (bâtiments, machines, marques) et des engagements (emprunts, garanties).', 'Les prévisions de la direction et ce qui les fonde.'],
    obtenir: 'Une fourchette de valeur argumentée, issue de plusieurs méthodes croisées, qui sert ensuite de base à la négociation.',
    attention: ['Confondre valeur et prix : le prix se fixe dans la négociation, face à un acquéreur précis.', 'S’en tenir à une seule méthode : chacune éclaire une facette de l’entreprise.'],
    voir: { id: 'cession', texte: 'La valorisation est une étape de la préparation d’une cession.' },
  },
  'montage-financier': {
    reunir: ['Les comptes historiques de l’entreprise.', 'Les hypothèses commerciales : clients, volumes, prix.', 'Le plan d’investissement et les financements déjà en place, avec leurs conditions.'],
    obtenir: 'Un business plan, la modélisation du projet d’investissement, une analyse d’opportunité et de faisabilité, puis le dossier de financement, de levée de fonds ou de rachat.',
    attention: ['Des hypothèses figées : un modèle se teste par scénarios avant d’être présenté.', 'Un besoin de trésorerie sous-estimé entre l’investissement et les premières recettes.'],
    voir: { id: 'levee-de-fonds', texte: 'Quand le dossier sert à ouvrir le capital : la levée de fonds.' },
  },
  reporting: {
    reunir: ['La liste des décisions que la direction prend à rythme fixe.', 'Les sources de chiffres : comptabilité, facturation, production.', 'Les rapports existants, et ce qui en est réellement lu.'],
    obtenir: 'Un système de reporting financier conçu et mis en place, des tableaux de bord de gestion et la préparation des reportings périodiques.',
    attention: ['Trop d’indicateurs : un tableau de bord que personne ne lit.', 'Des chiffres qui arrivent après la décision qu’ils devaient éclairer.'],
    voir: { id: 'conseil-financier-strategique', texte: 'Pour s’appuyer sur ces chiffres dans une décision de haut de bilan : le conseil financier stratégique.' },
  },
};
