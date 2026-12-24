// Navigation du gabarit d02. L'en-tête porte le premier entretien (V1, appel principal du cahier) ; la proposition
// (V2) est proposée dans les pages et sur /contact.
import { u } from '../lib/url';
import { parcours } from './site';
import { fr } from '../lib/fr';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/'), libelle: 'Accueil' },
  { href: u('/expertises/'), libelle: 'Expertises' },
  { href: u('/etudes-de-cas/'), libelle: fr('Les dossiers') },
  { href: u('/cabinet/'), libelle: 'Cabinet' },
  { href: u('/contact/'), libelle: 'Contact' },
];

export const action: Action | null = parcours('V1')?.formulaire ? { href: u('/contact/'), libelle: fr('Demander un entretien'), court: 'Entretien' } : null;
