// Questions des pages de service : matière d'exemples.json (texte générique du métier, sans fait), réécrite dans la
// voix du gabarit. Aucun prix, délai, garantie ni taux.
import { fr } from '../lib/fr';
import type { IdPartie } from './parties';
import type { QR } from './types';

const q = (question: string, r: string): QR => ({ q: fr(question), r: fr(r) });
const voir = q('Faut-il voir la maison avant de chiffrer ?', 'Oui : l’état des murs, l’accès au chantier et ce que cache un doublage changent le travail. On en profite pour dresser avec vous la liste de ce que vous voulez modifier.');
const preparer = q('Que préparer avant d’en parler ?', 'Les plans s’il y en a, quelques photos de l’existant et vos priorités. Une demande précise permet un chiffrage poste par poste.');
const ordre = q('Comment s’organise le démarrage ?', 'Avant d’ouvrir le chantier, on fixe l’ordre des travaux et on passe en revue les démarches, comme un permis quand il est requis.');
const fin = q('Comment se termine le chantier ?', 'Par un tour des travaux avec vous, pièce par pièce. Ce qui reste à reprendre est noté et traité avant de parler de chantier fini.');

export const QUESTIONS: Record<IdPartie, QR[]> = {
  toiture: [voir, q('La TVA peut-elle être réduite pour une rénovation ?', 'Certains travaux sur une habitation peuvent en bénéficier. Les conditions se vérifient auprès du SPF Finances avant de signer le devis.')],
  murs: [voir, q('Peut-on rester chez soi pendant les travaux ?', 'Cela dépend du chantier et des pièces touchées. La question se règle avec vous au moment de le préparer.')],
  interieur: [preparer, fin],
  dalle: [ordre, preparer],
  terrasse: [preparer, fin],
  annexe: [q('Peut-on vivre dans la maison pendant la construction de l’annexe ?', 'Une annexe se monte souvent dehors avant d’ouvrir le mur existant, ce qui limite la gêne. On le règle en préparant le chantier.'), ordre],
};
