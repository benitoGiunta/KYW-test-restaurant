// Navigation du site (arborescence de la fiche métier, pages à matière). L'en-tête porte le premier entretien (V1) ;
// la demande de proposition (V2) est proposée dans les pages et sur /proposition.
import { u } from '../lib/url';
import { parcours } from './site';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/expertises/'), libelle: 'Expertises' },
  { href: u('/etudes-de-cas/'), libelle: 'Études de cas' },
  { href: u('/cabinet/'), libelle: 'Cabinet' },
  { href: u('/contact/'), libelle: 'Contact' },
];

export const action: Action | null = parcours('V1')?.formulaire ? { href: u('/contact/'), libelle: 'Demander un entretien', court: 'Entretien' } : null;
