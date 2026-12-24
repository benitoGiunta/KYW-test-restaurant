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
