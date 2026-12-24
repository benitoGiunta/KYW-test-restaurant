// Navigation du site (arborescence de la fiche métier, pages à matière). L'en-tête porte le premier entretien (V1), premier
// parcours essentiel et action des pages ; la proposition (V2) reste proposée dans les pages. Une direction
// dont la conversion est V2 le remplace ici.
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

export const action: Action | null = parcours('V1')?.formulaire ? { href: u('/contact/'), libelle: 'Demander un entretien', court: 'Entretien' } : null;
