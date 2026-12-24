// Navigation du site. L'en-tête porte la demande d'entretien (V1), parcours principal de la direction ;
// la proposition (V2) reste à un clic depuis le menu du pied et chaque page.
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
