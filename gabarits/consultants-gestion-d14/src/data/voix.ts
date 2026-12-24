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
  'transmission-familiale': fr('Le successeur a besoin de temps pour prendre sa place, et le cédant pour quitter la sienne. Les proches qui ne reprennent pas ont aussi leur mot à dire : mieux vaut les entendre tôt.'),
  'levee-de-fonds': fr('Ouvrir son capital, c’est aussi choisir un partenaire. Le montant compte, comme la place que l’investisseur attend dans les décisions et l’horizon qu’il se donne.'),
};

/** Une phrase par temps de la méthode, dans l'ordre des cinq titres. */
export const temps: string[] = [
  fr('Un échange pour situer votre projet, qu’il soit à peine esquissé ou déjà engagé.'),
  fr('Vous précisez ce que vous voulez céder, reprendre ou financer, et ce que vous en attendez pour vous et pour l’entreprise.'),
  fr('Analyse, valorisation, documents de présentation : le dossier se monte avant le premier contact extérieur.'),
  fr('Contacts, échanges, négociations : les avocats, les comptables et les banques avancent au même rythme.'),
  fr('La signature des conventions conclut le projet. C’est le « closing ».'),
];

export const familleVoix: Record<string, string> = {
  Transactions: fr('Céder, reprendre, transmettre, ouvrir le capital.'),
  'Conseil financier': fr('Chiffrer, modéliser, suivre les décisions.'),
};
