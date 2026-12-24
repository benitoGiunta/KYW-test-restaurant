// Navigation du métier « entreprise générale » : quatre liens, l'action principale (devis, parcours V2) à part.
import { u } from '../lib/url';
import { parcoursPrincipal } from './site';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/realisations/'), libelle: 'Réalisations' },
  { href: u('/#services'), libelle: 'Services' },
  { href: u('/entreprise/'), libelle: 'Entreprise' },
  { href: u('/zone/'), libelle: 'Zone' },
];

const p = parcoursPrincipal();
export const action: Action | null = p ? { href: u('/devis/'), libelle: p.libelle_court ?? 'Demander un devis', court: 'Devis' } : null;
