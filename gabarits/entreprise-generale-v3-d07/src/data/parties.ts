// Les six zones de la coupe, une par service, dans l'ordre de la liste (Rénover, Construire, Aménager).
// `id` : zone du dessin (components/Maison.astro). `photo` : vue nette du service (jamais services[].photo floue).
import { site } from './site';
import type { Service } from './types';
import { fr } from '../lib/fr';

export type IdPartie = 'toiture' | 'murs' | 'interieur' | 'dalle' | 'terrasse' | 'annexe';
export interface Partie { id: IdPartie; service: string; nom: string; teinte: string; photo: string }

const TABLE: Omit<Partie, 'nom'>[] = [
  { id: 'murs', service: 'renovation', teinte: 'brique', photo: 'photos/recadrages/transformation-02.webp' },
  { id: 'toiture', service: 'toiture-facade', teinte: 'sauge', photo: 'photos/recadrages/transformation-08.webp' },
  { id: 'dalle', service: 'construction-neuve', teinte: 'sable', photo: 'photos/neuf-07.webp' },
  { id: 'annexe', service: 'extensions', teinte: 'brique', photo: 'photos/recadrages/annexe-05.webp' },
  { id: 'interieur', service: 'interieur', teinte: 'ardoise', photo: 'photos/recadrages/sanitaire-04.webp' },
  { id: 'terrasse', service: 'exterieur', teinte: 'sable', photo: 'photos/exterieur-04.webp' },
];

export const PARTIES: Partie[] = TABLE.map((t) => ({ ...t, nom: site.services?.find((s) => s.id === t.service)?.nom ?? '' })).filter((p) => p.nom);
export const partieDe = (service: string | null | undefined) => PARTIES.find((p) => p.service === service) ?? null;
export const servicesOrdonnes: Service[] = PARTIES.map((p) => site.services!.find((s) => s.id === p.service)!);
export const categories = [
  { nom: fr('Rénover'), services: ['renovation', 'toiture-facade'] },
  { nom: fr('Construire'), services: ['construction-neuve', 'extensions'] },
  { nom: fr('Aménager'), services: ['interieur', 'exterieur'] },
];
export const photoDe = (service: string) => partieDe(service)?.photo ?? null;
export const devisPour = (service?: string | null) => `/contact/${service ? `?type=${service}` : ''}`;
