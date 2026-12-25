// Contenu : faits de data/avocats/derenne-associes/ (donnees.json, textes du site actuel). Aucun champ inventé.
import contenu from './contenu.json';

export const cabinet = {
  nom: 'Derenne & Associés',
  forme: 'SRL',
  bce: '0444.337.796',
  tva: 'BE\u00a00444.337.796',
  rue: 'Rue Galliot 15/5',
  cp: '5000',
  commune: 'Namur',
  telephone: '081 22 45 74',
  email: 'info@derenne.law',
  mention: 'Consultations uniquement sur rendez-vous',
  acces: 'Le cabinet est situé à Namur, à deux pas de la gare et du nouveau palais de justice.',
  reseaux: { LinkedIn: 'https://www.linkedin.com/company/derenne-associ%C3%A9s/', Facebook: 'https://web.facebook.com/derenneetassocies/' },
};
export const liensOfficiels = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
};
export const adresseLigne = `${cabinet.rue}, ${cabinet.cp} ${cabinet.commune}`;
export const telHref = 'tel:+3281224574';
export const telAffiche = cabinet.telephone.replace(/ /g, '\u00a0');
export const carte = `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresseLigne)}`;

export const { dimensions, secretariat, honoraires, publications, articles } = contenu as typeof contenu & { dimensions: Record<string, { largeur: number; hauteur: number }> };
export const avocats = contenu.avocats;
export const nomAvocat = (id: string) => `Me ${avocats.find((a) => a.id === id)!.nom}`;

/** Libellés recopiés de la fiche de chaque personne (site du cabinet et annuaire). */
const combine = 'Responsabilité, assurances, circulation routière';
export const fiches: Record<string, string[]> = {
  'david-lefevre': [combine, 'Droit de la famille', 'Droit social'],
  'andrea-cataldo': [combine],
  'lydie-potelle': ['Circulation routière', 'Réparation du dommage', 'Assurances', 'Responsabilité civile', combine],
  'macha-vanhooland': ['Responsabilité civile', 'Assurances', 'Réparation du dommage', 'Circulation routière', 'Droit de la jeunesse'],
};
export const specialistes: Record<string, string> = {
  'david-lefevre': 'droit de la responsabilité, assurances et circulation routière',
  'andrea-cataldo': 'droit de la responsabilité, assurances et circulation routière',
};
export const inscritsBarreau = avocats.filter((a) => a.barreau).map((a) => a.id);
export const aideJuridique = ['david-lefevre', 'andrea-cataldo', 'lydie-potelle', 'macha-vanhooland', 'marine-tooth', 'adrien-beine'];

export interface Matiere { id: string; nom: string; texte: string; situations: string[]; avocats: [string, string][] }
export const matieres: Matiere[] = [
  {
    id: 'circulation-routiere', nom: 'Circulation routière',
    texte: 'Notre équipe accompagne aussi bien les personnes mises en cause pour une infraction que les victimes d’accidents de la route.',
    situations: ['Défense pénale', 'Infractions au code de la route', 'Indemnisation des victimes', 'Procédure devant le Tribunal de Police'],
    avocats: [['david-lefevre', combine], ['andrea-cataldo', combine], ['lydie-potelle', 'Circulation routière'], ['macha-vanhooland', 'Circulation routière']],
  },
  {
    id: 'reparation-du-dommage', nom: 'Réparation du dommage',
    texte: 'Notre cabinet évalue votre dossier et vous accompagne à chaque étape.',
    situations: ['Dommage corporel', 'Dommage matériel', 'Demande et suivi d’expertises médicales ou autres', 'Accidents du travail', 'Assurance maladie-invalidité'],
    avocats: [['lydie-potelle', 'Réparation du dommage'], ['macha-vanhooland', 'Réparation du dommage']],
  },
  {
    id: 'assurances', nom: 'Assurances',
    texte: 'Sollicités tant pour le conseil que pour la gestion des litiges, nous accompagnons particuliers, entreprises et professionnels du secteur à chaque étape, de la souscription d’une assurance à la résolution d’un contentieux.',
    situations: ['RC auto et dégâts matériels', 'RC exploitation', 'RC immeuble', 'RC vie privée et familiale', 'Assurance incendie', 'Protection juridique ou «\u00a0défense en justice\u00a0»'],
    avocats: [['david-lefevre', combine], ['andrea-cataldo', combine], ['lydie-potelle', 'Assurances'], ['macha-vanhooland', 'Assurances']],
  },
  {
    id: 'responsabilite', nom: 'Responsabilité',
    texte: 'Que vous soyez confronté à un accident, une erreur, une faute professionnelle ou à une situation de responsabilité sans faute, notre cabinet vous accompagne pour anticiper les risques et résoudre les litiges.',
    situations: ['Accidents', 'Responsabilité pour faute ou sans faute', 'Responsabilité en matière de construction', 'Responsabilité médicale', 'Responsabilités professionnelles', 'Troubles de voisinage'],
    avocats: [['david-lefevre', combine], ['andrea-cataldo', combine], ['lydie-potelle', 'Responsabilité civile'], ['macha-vanhooland', 'Responsabilité civile']],
  },
  {
    id: 'contrats-obligations', nom: 'Contrats et obligations',
    texte: 'Chez Derenne & Associés, nous conseillons et représentons particuliers, entrepreneurs et entreprises pour la gestion de tous leurs contrats et obligations légales.',
    situations: ['Droit des obligations', 'Baux (résidence principale, baux commerciaux,…)', 'Litiges immobiliers (vente, copropriété etc.)', 'Récupérations de créances, saisies et voies d’exécution', 'Droit de la construction', 'Droit des biens'],
    avocats: [],
  },
];
export const matiereDe = (id: string) => matieres.find((m) => m.id === id)!;

/** Le panneau : intitulés nominaux tirés des listes de domaines du cabinet (jamais de question). */
export interface Message { slug: string; lignes: string[]; situation: string; matiere: string }
export const messages: Message[] = [
  // Le premier est le plus étendu : il reste le LCP, les suivants sont plus petits.
  { slug: 'tribunal-de-police', lignes: ['Procédure au', 'Tribunal', 'de Police'], situation: 'Procédure devant le Tribunal de Police', matiere: 'circulation-routiere' },
  { slug: 'infractions', lignes: ['Infractions', 'au code', 'de la route'], situation: 'Infractions au code de la route', matiere: 'circulation-routiere' },
  { slug: 'defense-penale', lignes: ['Défense', 'pénale'], situation: 'Défense pénale', matiere: 'circulation-routiere' },
  { slug: 'victimes', lignes: ['Indemnisation', 'des victimes'], situation: 'Indemnisation des victimes', matiere: 'circulation-routiere' },
  { slug: 'dommage-corporel', lignes: ['Dommage', 'corporel'], situation: 'Dommage corporel', matiere: 'reparation-du-dommage' },
  { slug: 'accidents-travail', lignes: ['Accidents', 'du travail'], situation: 'Accidents du travail', matiere: 'reparation-du-dommage' },
  { slug: 'incendie', lignes: ['Assurance', 'incendie'], situation: 'Assurance incendie', matiere: 'assurances' },
  { slug: 'medicale', lignes: ['Responsabilité', 'médicale'], situation: 'Responsabilité médicale', matiere: 'responsabilite' },
  { slug: 'voisinage', lignes: ['Troubles de', 'voisinage'], situation: 'Troubles de voisinage', matiere: 'responsabilite' },
];

export const mission = [
  { titre: 'Comprendre le problème', texte: 'L’avocat endosse le problème de son client et le fait sien. Pour y arriver, nous prenons le temps nécessaire de l’écoute, en recadrant le litige.' },
  { titre: 'Informer', texte: 'Le client doit rester maître de son dossier, avoir une vision réaliste et apprendre rapidement les informations destinées à le rassurer et à lui donner de la prévisibilité.' },
  { titre: 'Éviter le procès', texte: 'Négocier permet de gagner du temps, d’éviter des frais et surtout d’élaborer une solution prévisible.' },
  { titre: 'Plaider s’il le faut', texte: 'Si le procès est inévitable, nous préparons le dossier en vue de le plaider.' },
];
export const protectionJuridique = [
  'Lorsque vous nous consultez, nous vous demanderons toujours si vous êtes couvert ou non par un assureur de la protection juridique (défense en justice).',
];
export const presentation = 'Nous pratiquons les matières que nous connaissons bien.';
export const histoire = 'Fondé par Me Jacques Derenne, le cabinet s’est structuré sous l’impulsion de Michel Derenne et Pascal Depauw. La société Derenne & Associés a été cofondée en juin 1991. Elle est aujourd’hui dirigée par Me David Lefèvre et Me Andrea Cataldo.';
export const description = 'Derenne & Associés, cabinet d’avocats à Namur : accidents, responsabilité, assurances, circulation routière. Consultations sur rendez-vous.';
