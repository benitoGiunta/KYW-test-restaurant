// Matière générique du métier (exemples.json), réécrite dans la voix « registre » : net, sans chiffre ni promesse.
import { fr } from '../lib/fr';

const q = (question: string, r: string) => ({ q: fr(question), r: fr(r) });
export const questions = {
  premierEchange: q('Que se passe-t-il au premier entretien ?', 'On note votre projet, le point où il en est et ce que vous attendez de nous. L’entreprise, vos objectifs personnels et votre calendrier y ont leur place. Vous repartez avec les étapes possibles mises au clair.'),
  quand: q('Quand commencer à préparer une vente ?', 'Bien avant de vendre. L’organisation, la place que tient le dirigeant et des comptes lisibles comptent aux yeux d’un repreneur. Une réflexion entamée tôt laisse le temps de corriger ce qui peut l’être.'),
  valeur: q('Comment se fixe la valeur d’une entreprise ?', 'Aucune formule unique ne la donne. Rentabilité, perspectives, actifs et prix qu’un acquéreur accepte de payer entrent en compte. Plusieurs méthodes se recoupent jusqu’à une fourchette argumentée, base de la négociation.'),
  reprendre: q('Par où commence une reprise ?', 'Par le portrait de ce que vous cherchez : secteur, taille, région, rôle que vous voulez tenir. Viennent ensuite la recherche de cibles et leur analyse, avant la moindre offre.'),
  famille: q('Et pour transmettre à un enfant ?', 'Entreprise, patrimoine et famille se mêlent. Il faut préparer la personne qui succède, organiser le retrait de celle qui cède et choisir un montage : vente, donation ou les deux.'),
};
// Description de chacune des cinq étapes, dans l'ordre (la première reprend les données du cabinet).
export const etapes: Record<string, string> = {
  'Premier contact': fr('Vous exposez le projet, même à l’état d’idée. Nous écoutons et posons les questions utiles.'),
  'Réflexion': fr('Céder tout ou partie, à qui, à quel moment, avec quelles attentes pour vous et pour l’entreprise : ces réponses fixent le cap.'),
  'Préparation': fr('Analyse de l’entreprise, valorisation, documents de présentation : de quoi permettre à un acquéreur ou un investisseur de se faire une opinion, et limiter les surprises.'),
  'Mise en œuvre': fr('Contacts, échanges, négociations jusqu’aux conventions. Nous coordonnons avocats, comptables et banques pour que chacun avance au même rythme.'),
  'Bouclage (le « closing »)': fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.'),
};
// Les « Repères » des fiches peu documentées ont été retirés en révision 1 (faits et livrables non publiés).

// Cas (jury final) : le travail du cabinet réécrit sans ton de communiqué, à partir des seuls faits des données
// (qui le cabinet représentait, quelle opération, entre qui). La difficulté propre à chaque dossier n'est pas publiée :
// elle n'est pas écrite (demandée au client). `issue` ne remplace le résultat que s'il manque (R-Medic).
export const cas: Record<string, { travail: string; issue?: string }> = {
  fidusud: { travail: fr('Pour la famille Legrain, qui détenait l’entreprise depuis deux générations, le cabinet a accompagné la cession de Fidusud à Thomas Decamps.') },
  yvelec: { travail: fr('Le cabinet a accompagné Yves Dauginet, fondateur d’Yvelec, dans la transmission de l’entreprise à deux repreneurs, Benoît Fabry et Jan Van der Beke.') },
  synaco: { travail: fr('Le cabinet a suivi la cédante, Pascale Azzam, du début à la fin du processus de cession.') },
  'omega-group': { travail: fr('Le cabinet a accompagné les deux parties et conduit tout le processus du rachat par la direction (MBO) : Petros Ioannou cède l’entreprise à Jérémy Busiau.') },
  'entreprises-denis': { travail: fr('Le cabinet a accompagné la cession des Entreprises Denis, dirigées depuis près de vingt ans par Fabrice Nibus, à Jérémy Monciaux.') },
  'r-medic': {
    travail: fr('Le cabinet a conseillé le groupe dans l’ouverture de son capital à Stéphane Masson, aux côtés des actionnaires fondateurs Stéphane Richter et Éric Romain.'),
    issue: fr('Stéphane Masson entre au capital et s’associe aux fondateurs. Le groupe, soutenu par Wallonie Entreprendre, entend poursuivre sa croissance dans les transports médico-sanitaires, l’aide médicale urgente et le transport de personnes à mobilité réduite.'),
  },
  'si-hbel-stassart': { travail: fr('Côté acquéreur, le cabinet a accompagné le Groupe SI-HBEL dans l’achat de Travaux Publics JM Stassart SA.') },
  houppe: { travail: fr('Le cabinet a accompagné la brasserie dans cette augmentation de capital, jusqu’à l’entrée des nouveaux actionnaires.') },
  solidfog: { travail: fr('Le cabinet a conseillé Yves Marée, actionnaire fondateur, dans le rapprochement de Solidfog Technologies avec l’entreprise française Devea Environnement.') },
};

// Fiches conseil sans déroulé publié (jury final) : ce que couvre la mission, repris terme à terme du résumé publié
// par le cabinet (aucun livrable, rythme ni délai ajouté : demandés au client). Remplace le résumé en chapeau.
export const couvre: Record<string, string[]> = {
  reporting: [fr('Conception et mise en place d’un système de reporting financier'), fr('Tableaux de bord de gestion'), fr('Préparation des reportings périodiques')],
  'montage-financier': [fr('Business plan'), fr('Modélisation de projets d’investissement'), fr('Analyse d’opportunité et de faisabilité'), fr('Dossier de financement ou de refinancement'), fr('Dossier de levée de fonds'), fr('Dossier de rachat d’entreprise')],
  'conseil-financier-strategique': [fr('Appui au conseil d’administration, au CEO et au CFO'), fr('Gestion financière courante : reporting périodique, diagnostic spécifique'), fr('Opérations de haut de bilan : partenariat, scission, acquisition, investissement, ouverture du capital, refinancement')],
};
