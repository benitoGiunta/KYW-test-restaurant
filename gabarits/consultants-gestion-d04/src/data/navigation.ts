// Navigation d04. L'action de l'en-tête est le premier entretien (V1) ; la proposition (V2) est offerte dans les pages.
import { u } from '../lib/url';
import { parcours } from './site';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/'), libelle: 'Accueil' },
  { href: u('/expertises/'), libelle: 'Expertises' },
  { href: u('/etudes-de-cas/'), libelle: 'Études de cas' },
  { href: u('/cabinet/'), libelle: 'Cabinet' },
  { href: u('/proposition/'), libelle: 'Proposition' },
  { href: u('/contact/'), libelle: 'Contact' },
];

export const action: Action | null = parcours('V1')?.formulaire ? { href: u('/contact/'), libelle: 'Demander un entretien', court: 'Entretien' } : null;
