// La roue : 24 situations, quatre par matière. Chaque phrase reformule à la première personne
// un intitulé publié par le cabinet (`prestation`), sans rien y ajouter.
import { site, type Matiere } from './site';

export type Ton = 'paille' | 'ciel' | 'menthe';
export const tons: Record<string, Ton> = {
  civil: 'paille', famille: 'ciel', responsabilite: 'menthe',
  commercial: 'paille', administratif: 'ciel', 'social-fiscal': 'menthe',
};

// [slug, matière, intitulé publié, phrase]
const table: [string, string, string, string][] = [
  ['divorce', 'famille', 'Divorce', 'Je veux divorcer ou mon conjoint le demande.'],
  ['licenciement', 'social-fiscal', 'Licenciement', 'Je fais face à un licenciement.'],
  ['bail-et-location', 'civil', 'Bail et location', 'J’ai un problème de bail ou de location.'],
  ['defense-penale', 'responsabilite', 'Défense pénale', 'Je dois me défendre au pénal.'],
  ['recouvrement', 'commercial', 'Recouvrement des créances', 'Mes factures ne sont pas payées.'],
  ['urbanisme', 'administratif', 'Urbanisme', 'J’ai une question d’urbanisme.'],
  ['succession', 'famille', 'Succession', 'Une succession se règle mal.'],
  ['prejudice-corporel', 'responsabilite', 'Préjudice corporel', 'J’ai subi un préjudice corporel.'],
  ['troubles-du-voisinage', 'civil', 'Troubles du voisinage', 'J’ai un conflit avec mes voisins.'],
  ['conflit-administration', 'administratif', 'Conflit avec l’administration', 'Je suis en conflit avec l’administration.'],
  ['liquidation-faillite', 'commercial', 'Liquidation et faillite', 'Mon entreprise va vers la liquidation ou la faillite.'],
  ['impots', 'social-fiscal', 'Impôts', 'J’ai un différend sur mes impôts.'],
  ['pension-alimentaire', 'famille', 'Pension alimentaire', 'La pension alimentaire pose question.'],
  ['rupture-de-contrats', 'civil', 'Rupture de contrats', 'Un contrat est rompu.'],
  ['contravention', 'responsabilite', 'Contravention', 'J’ai reçu une contravention.'],
  ['contrat-de-travail', 'social-fiscal', 'Contrat de travail', 'Mon contrat de travail pose problème.'],
  ['marches-publics', 'administratif', 'Marchés publics', 'Un marché public me pose problème.'],
  ['actionnaires', 'commercial', 'Litige entre actionnaires', 'Les actionnaires ne s’entendent plus.'],
  ['separation', 'famille', 'Séparation', 'Nous nous séparons.'],
  ['assurances', 'responsabilite', 'Assurances', 'J’ai un litige avec une assurance.'],
  ['redaction-de-contrat', 'civil', 'Rédaction de contrat', 'Je dois faire rédiger un contrat.'],
  ['refus-de-nomination', 'administratif', 'Refus de nomination', 'Ma nomination a été refusée.'],
  ['droit-des-societes', 'commercial', 'Droit des sociétés', 'J’ai une question sur ma société.'],
  ['charges-professionnelles', 'social-fiscal', 'Charges professionnelles', 'Le fisc discute mes charges professionnelles.'],
];

export interface Situation { slug: string; texte: string; prestation: string; ton: Ton; matiere: Matiere }
// Un aplat par situation, en rotation : chaque cran tourné change la couleur.
const rotation: Ton[] = ['ciel', 'paille', 'menthe'];
export const situations: Situation[] = table.map(([slug, id, prestation, texte], i) => ({
  slug, texte, prestation, ton: rotation[i % 3], matiere: site.matieres.find((m) => m.id === id)!,
}));

export const textes = {
  question: 'Qu’est-ce qui vous arrive ?',
  consigne: 'Tournez la roue jusqu’à votre situation.',
  rdv: 'Prendre rendez-vous',
  appeler: 'Appeler le cabinet',
  rappel: 'Notez la date à laquelle vous avez reçu un courrier, une convocation ou un acte, et parlez-en au cabinet : certains délais sont courts.',
  miseEnGarde: 'N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.',
  vide: 'Cette page n’existe pas',
};
