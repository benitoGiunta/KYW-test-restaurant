// Navigation du site : le gabarit l'adapte à ses pages (libellés courts, 5 liens au plus en général).
// L'action principale vient du parcours essentiel qui porte un formulaire (fiche-metier.json → libelle_court).
import { u } from '../lib/url';
import { parcoursPrincipal } from './site';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/'), libelle: 'Accueil' },
  { href: u('/services/'), libelle: 'Services' },
  { href: u('/realisations/'), libelle: 'Réalisations' },
  { href: u('/contact/'), libelle: 'Contact' },
];

const p = parcoursPrincipal();
export const action: Action | null = p ? { href: u('/contact/'), libelle: p.libelle_court ?? 'Nous contacter', court: 'Devis' } : null;
