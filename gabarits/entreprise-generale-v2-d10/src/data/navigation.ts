// Navigation : quatre liens, l'action principale (devis, parcours V2) à part.
import { u } from '../lib/url';
import { fr } from '../lib/fr';
import type { LienNav, Action } from '../components/EnTete.astro';

export const liens: LienNav[] = [
  { href: u('/realisations/'), libelle: 'Réalisations' },
  { href: u('/#services'), libelle: 'Enveloppe' },
  { href: u('/entreprise/'), libelle: 'Entreprise' },
  { href: u('/zone/'), libelle: 'Zone' },
];

export const action: Action | null = { href: u('/devis/'), libelle: fr('Décrire mon projet'), court: 'Devis' };
