// Navigation du site (arborescence de la fiche métier, pages à matière). L'en-tête porte la demande de proposition
// (V2) ; le premier entretien (V1) est proposé dans les pages et sur /contact.
import { u } from '../lib/url';
import { parcours } from './site';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/'), libelle: 'Accueil' },
  { href: u('/expertises/'), libelle: 'Expertises' },
  { href: u('/etudes-de-cas/'), libelle: 'Études de cas' },
  { href: u('/cabinet/'), libelle: 'Cabinet' },
  { href: u('/contact/'), libelle: 'Contact' },
];

export const action: Action | null = parcours('V2')?.formulaire ? { href: u('/proposition/'), libelle: 'Demander une proposition', court: 'Proposition' } : null;
