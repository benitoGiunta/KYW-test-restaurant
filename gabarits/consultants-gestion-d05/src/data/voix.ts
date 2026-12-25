// Voix de la direction d05 (C2, éditorial narratif, vouvoiement). Textes adaptables ; aucun fait qui ne soit au dossier.
import { fr } from '../lib/fr';
import { e } from './site';
import { cabinet, consultants, ressources } from './metier';

// Nombres annoncés par le dossier (équipe de onze, trois associés).
export const NB_ASSOCIES_EN_LETTRES = 'Trois';
export const NB_EQUIPE_EN_LETTRES = 'onze';

// Ordre de la signature : Rémy Templier ouvre le premier écran (matrice : photo_ouverture photos/remy-templier.jpg,
// chantier portrait-remy-templier ; planche des heros tour 1 : David Franeau reste l'ouverture de d15).
const ORDRE_ASSOCIES = ['remy-templier', 'david-franeau', 'maxime-claes'];
const rangAssocie = (id: string) => { const i = ORDRE_ASSOCIES.indexOf(id); return i < 0 ? ORDRE_ASSOCIES.length : i; };
export const associes = consultants.filter((c) => c.role === 'Associé')
  .sort((a, b) => rangAssocie(a.id) - rangAssocie(b.id));
export const equipe = consultants.filter((c) => c.role !== 'Associé');
/** Seules les personnes dont le parcours est connu ont une page. */
export const aUnePage = (c: { parcours: string | null }) => Boolean(c.parcours);
export const prenom = (nom: string) => nom.split(' ')[0];
export const nomFamille = (nom: string) => nom.split(' ').slice(1).join(' ');
export const paragraphes = (t: string | null) => (t ? t.split(/\n+/) : []);
export const debut = (t: string | null, n = 2) => (paragraphes(t)[0] ?? '').split(/(?<=[.!?]) +(?=[A-ZÉ])/).slice(0, n).join(' ');

const commune = e.adresse?.commune;
export const voix = {
  h1: fr(`Conseil en cession et finance d’entreprise${commune ? ` à ${commune}` : ''}`),
  sousTitre: fr(`${NB_ASSOCIES_EN_LETTRES} associés, une équipe de ${NB_EQUIPE_EN_LETTRES} : ${e.nom} accompagne les dirigeants de PME${cabinet.fondation ? ` depuis ${cabinet.fondation}` : ''}.`),
  action: fr('Demander un entretien'),
  metiers: fr('Vendre, reprendre, transmettre, financer'),
  parcours: fr('Qui vous allez rencontrer en lisant ces lignes'),
  equipe: fr('Le reste de l’équipe'),
  cas: fr('Neuf histoires d’entreprises, racontées une à une'),
};

// Réécriture des textes génériques du métier (exemples.json), sans durée, prix ni promesse.
export const recit = {
  premierEchange: fr('La première conversation part de votre histoire : où en est l’entreprise, ce que vous voulez pour vous et pour elle, le calendrier que vous avez en tête. Vous repartez en voyant plus clairement les étapes qui s’ouvrent.'),
  quandPreparer: fr('Une vente se joue bien avant la signature. La place que vous occupez dans l’entreprise, son organisation et la clarté de ses comptes pèsent sur l’envie d’un repreneur. Commencer tôt laisse le temps de corriger ce qui peut l’être.'),
  valeur: fr('Aucune formule ne donne à elle seule la valeur d’une entreprise. Rentabilité, perspectives, actifs et ce qu’un acquéreur accepte de payer se croisent jusqu’à une fourchette que l’on peut défendre à la table des négociations.'),
  reprendre: fr('Reprendre, c’est d’abord dire ce que vous cherchez : un secteur, une taille, une région, la place que vous voulez y tenir. Les cibles viennent ensuite, puis l’examen de celles qui vous ressemblent, avant toute offre.'),
  famille: fr('Passer la main à un enfant touche à l’entreprise, au patrimoine et aux liens de famille. Il faut préparer celui ou celle qui reprend, organiser le retrait du cédant et choisir la voie qui convient : vente, donation ou un mélange des deux.'),
  reflexion: fr('Avant la première démarche, on met des mots sur vos intentions : céder tout ou une partie, à qui, quand, et ce que vous attendez pour la suite. Tout le reste du projet suit ce cap.'),
  preparation: fr('On réunit ce qu’un acquéreur ou un investisseur voudra lire pour se faire une idée : analyse de l’entreprise, valorisation, documents de présentation. Un dossier solide évite bien des surprises ensuite.'),
  miseEnOeuvre: fr('Viennent les contacts, les échanges, les négociations et les conventions. Le conseil tient le fil entre avocats, comptables et banques pour que chacun avance au même pas.'),
};

export const recitExpertise: Record<string, { titre: string; texte: string }[]> = {
  cession: [{ titre: fr('Quand s’y préparer ?'), texte: recit.quandPreparer }, { titre: fr('Comment se forme un prix ?'), texte: recit.valeur }],
  acquisition: [{ titre: fr('Par où commence une reprise ?'), texte: recit.reprendre }],
  'transmission-familiale': [{ titre: fr('Et quand l’entreprise reste dans la famille ?'), texte: recit.famille }],
  evaluation: [{ titre: fr('Ce que vaut une entreprise'), texte: recit.valeur }],
};

// Publication du cabinet rattachée à une expertise par son sujet (titre), sans auteur attribué.
const SUJETS: Record<string, RegExp> = {
  cession: /\bMBO\b|cédant/i,
  acquisition: /reprise/i,
  evaluation: /valoris/i,
  'levee-de-fonds': /financement/i,
  'montage-financier': /financement|MBO/i,
};
export const lectureDe = (id: string) => (SUJETS[id] ? ressources.find((r) => SUJETS[id].test(r.titre)) ?? null : null);
export const moisAnnee = (d: string) => new Date(`${d.replace(/[^\d-]/g, '')}T12:00:00Z`).toLocaleDateString('fr-BE', { month: 'long', year: 'numeric' });

// Textes des temps de la méthode (exemples.json réécrits), dans l'ordre de methode[] ; null quand rien n'est au dossier.
export const texteDesTemps = [fr('Au début de la réflexion ou déjà bien avancé, vous prenez contact sans engagement : on écoute le projet tel qu’il est, avant d’en tracer la suite.'), recit.reflexion, recit.preparation, recit.miseEnOeuvre, fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.')];

// Révision 2 : le rôle du cabinet dans chaque cas, réécrit des annonces (« Closing a eu le plaisir… ») sans rien ajouter.
export const roleDuCabinet: Record<string, string> = {
  fidusud: fr('Le cabinet a accompagné la famille Legrain dans la cession de Fidusud à Thomas Decamps.'),
  yvelec: fr('Le cabinet a accompagné la transmission d’Yvelec, de son fondateur Yves Dauginet à ses deux repreneurs.'),
  synaco: fr('Le cabinet a accompagné Pascale Azzam tout au long de la cession de Synaco.'),
  'omega-group': fr('Le cabinet a accompagné les deux parties et mené tout le processus qui a conduit à la transaction.'),
  'entreprises-denis': fr('Le cabinet a accompagné la cession des Entreprises Denis à Jérémy Monciaux.'),
  'r-medic': fr('Le cabinet a accompagné R-Medic dans l’ouverture de son capital à Stéphane Masson, qui s’associe aux fondateurs Stéphane Richter et Éric Romain.'),
  'si-hbel-stassart': fr('Le cabinet a accompagné le Groupe SI-HBEL dans l’acquisition de Travaux Publics JM Stassart SA.'),
  houppe: fr('Le cabinet a accompagné la Brasserie Houppe pendant son augmentation de capital.'),
  solidfog: fr('Le cabinet a accompagné Yves Marée, actionnaire fondateur, dans le rapprochement de Solidfog avec le français Devea.'),
};
export const roleDe = (r: { id: string; intervention: string | null }) =>
  roleDuCabinet[r.id] ?? (r.intervention ? r.intervention.replace(/^Closing (a eu le plaisir d’|est (ravi|fier) d’avoir |a )accompagné/, 'Le cabinet a accompagné') : null);

// Révision collection (garde-fou 3.2) : le titre du cas dit l'opération (qui cède à qui, type), tirée des faits du dossier.
export const operationDuCas: Record<string, string> = {
  fidusud: fr('Cession de Fidusud, de la famille Legrain à Thomas Decamps'),
  yvelec: fr('Transmission d’Yvelec, de son fondateur Yves Dauginet à Benoît Fabry et Jan Van der Beke'),
  synaco: fr('Cession de Synaco, de Pascale Azzam à Geoffroy Dieu et Raphaël Mirgaux'),
  'omega-group': fr('Rachat par la direction : Omega Group passe de Petros Ioannou à Jérémy Busiau'),
  'entreprises-denis': fr('Cession des Entreprises Denis, de Fabrice Nibus à Jérémy Monciaux'),
  'r-medic': fr('Ouverture du capital de R-Medic à Stéphane Masson'),
  'si-hbel-stassart': fr('Acquisition de Travaux Publics JM Stassart par le Groupe SI-HBEL'),
  houppe: fr('Augmentation de capital de la Brasserie Houppe, avec une dizaine d’investisseurs namurois'),
  solidfog: fr('Rapprochement de Solidfog Technologies avec le français Devea'),
};
// Rôle : `transactions[].role` quand il existe, sinon le seul fait de l'annonce qui n'est pas déjà dans le titre ; null sinon (Yvelec).
export const roleCourt: Record<string, string | null> = {
  fidusud: fr('Conseil du cédant, aux côtés de la famille Legrain.'),
  yvelec: null,
  synaco: fr('Conseil du cédant, aux côtés de Pascale Azzam tout au long du processus.'),
  'omega-group': fr('Aux côtés des deux parties, conduite de tout le processus jusqu’à la transaction.'),
  'entreprises-denis': fr('Conseil du cédant.'),
  'r-medic': fr('Aux côtés du groupe R-Medic, qui associe Stéphane Masson à ses fondateurs.'),
  'si-hbel-stassart': fr('Conseil de l’acquéreur, le Groupe SI-HBEL.'),
  houppe: fr('Aux côtés de la brasserie pendant l’opération.'),
  solidfog: fr('Aux côtés d’Yves Marée, actionnaire fondateur de Solidfog.'),
};
// Type affiché dans les listes : celui que disent le récit et le registre quand il diffère de l'expertise de rattachement
// (jury final 2 : Omega Group « Cession » contre « Rachat par la direction », Solidfog contre « Rapprochement »).
const TYPE_OPERATION: Record<string, string> = { 'omega-group': 'Rachat par la direction', solidfog: 'Rapprochement' };
export const typeCas = (r: { id: string }, nomExpertise?: string) => TYPE_OPERATION[r.id] ?? nomExpertise ?? '';
export const titreCas = (r: { id: string; titre: string }) => operationDuCas[r.id] ?? r.titre;
export const roleCas = (r: { id: string; intervention: string | null }) => (r.id in roleCourt ? roleCourt[r.id] : roleDe(r));

// Une phrase de parcours par associé (faits du dossier, aucune spécialité attribuée : consigne 17).
export const phraseAssocie: Record<string, string> = {
  'remy-templier': fr('Juriste et diplômé en gestion (HEC Liège), au cabinet depuis 2015.'),
  'david-franeau': fr('Ingénieur de gestion, plus de vingt ans en transmission et finance d’entreprise ; associé depuis 2015.'),
  'maxime-claes': fr('Ingénieur de gestion (HEC Liège), au cabinet depuis 2018 ; niveaux I, II et III du programme CFA.'),
};

// Ce que recouvre une expertise sans déroulé : le résumé du dossier mis en liste (mêmes mots, sans « etc. »).
export const missionDe: Record<string, string[]> = {
  reporting: ['Conception et mise en place de systèmes de reporting financier', 'Tableaux de bord de gestion', 'Préparation des reportings périodiques'],
  'montage-financier': ['Business plan', 'Modélisation de projets d’investissement', 'Analyse d’opportunité et de faisabilité', 'Dossier de financement ou de refinancement, de levée de fonds, de rachat d’entreprise'].map((t) => fr(t)),
  'conseil-financier-strategique': [fr('Gestion financière courante, aux côtés du conseil d’administration, du CEO ou du CFO : reporting périodique, diagnostic spécifique'), fr('Opérations de « haut de bilan » : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement')],
};

// Jury final 2 : chaque publication mène à son texte sur le site actuel du cabinet (slug des pages relevées dans
// client/site-actuel/pages/ ; l'adresse d'« invests régionaux » est citée telle quelle dans client/dossier.md).
const PUBLICATIONS: [RegExp, string][] = [
  [/invests régionaux/i, 'invests-regionaux'],
  [/Management Buy Out/i, 'le-management-buy-out-mbo-est-il-toujours-une-option-de-sortie-interessante-pour-un-cedant'],
  [/sourcer un bon dossier/i, 'comment-sourcer-un-bon-dossier-de-reprise'],
  [/méthode des multiples/i, 'valorisation-des-pme-la-methode-des-multiples-comme-methode-intrinseque'],
];
export const lienPublication = (titre: string) => {
  const p = PUBLICATIONS.find(([re]) => re.test(titre));
  return p ? `https://www.closing.be/${p[1]}/` : null;
};
