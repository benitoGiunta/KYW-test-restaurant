// Navigation du site. L'en-tête porte le premier entretien (V1, visible à 1440 et à 390) ; la proposition (V2) est
// offerte dans les pages. L'inscription acquéreur vit dans la bande indigo.
import { u } from '../lib/url';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/'), libelle: 'Accueil' },
  { href: u('/expertises/'), libelle: 'Expertises' },
  { href: u('/etudes-de-cas/'), libelle: 'Études de cas' },
  { href: u('/cabinet/'), libelle: 'Cabinet' },
  { href: u('/contact/'), libelle: 'Contact' },
];

export const action: Action | null = { href: u('/contact/'), libelle: 'Demander un entretien', court: 'Entretien' };
