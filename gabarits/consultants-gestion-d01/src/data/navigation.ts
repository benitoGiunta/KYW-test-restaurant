// Navigation du site (arborescence de la fiche métier, pages à matière). L'en-tête porte la demande de proposition
// (V2) ; le premier entretien (V1) est proposé dans les pages et sur /contact.
import { u } from '../lib/url';
import { parcours } from './site';
import { transactions } from './metier';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  // Accès permanent aux opérations (étalon atoutcapital) : le registre de l'accueil, avec son nombre calculé.
  { href: u('/#registre'), libelle: transactions.length ? `Registre\u00A0(${transactions.length})` : 'Accueil' },
  { href: u('/expertises/'), libelle: 'Expertises' },
  { href: u('/etudes-de-cas/'), libelle: 'Études de cas' },
  { href: u('/cabinet/'), libelle: 'Cabinet' },
  { href: u('/contact/'), libelle: 'Contact' },
];

export const action: Action | null = parcours('V2')?.formulaire ? { href: u('/proposition/'), libelle: 'Demander une proposition', court: 'Proposition' } : null;
