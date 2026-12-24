// Les six parties de la maison : une seule liste pour le dessin, les pastilles, les boutons, les panneaux et le devis.
// Ordre = ordre d'activation au défilement : « toiture » au repos (0 %), « intérieur » à 50 %, « terrasse » à 100 %.
// Révision heros (24/12) : toiture par défaut (sauge), la sélection porte le vert d'eau ; la toiture n'ouvre plus sur
// transformation-08 ni -02 (photos d'ouverture de d06 et d10), murs ne répète plus transformation-03.
import { site } from './site';
import type { Service } from './types';
import { fr } from '../lib/fr';
import actifsBruts from './client/actifs.json';

export type IdPartie = 'toiture' | 'murs' | 'interieur' | 'dalle' | 'terrasse' | 'annexe';

export interface Partie {
  id: IdPartie;
  num: number;
  nom: string;
  service: string; // id dans donnees.json
  photos: string[]; // chemins d'actifs.json, deux ou trois
  capacite: string; // capacité enregistrée à la BCE (certifications de donnees.json)
}

const brut: Omit<Partie, 'num'>[] = [
  { id: 'toiture', nom: 'Toiture et façade', service: 'toiture-facade', capacite: 'toiture, étanchéité',
    photos: ['photos/recadrages/transformation-03.webp', 'photos/recadrages/transformation-08.webp'] },
  { id: 'murs', nom: 'Murs et baies', service: 'renovation', capacite: 'entreprise générale',
    photos: ['photos/recadrages/transformation-04.webp', 'photos/recadrages/transformation-01.webp'] },
  { id: 'interieur', nom: 'Intérieur (salle de bain et grenier)', service: 'interieur', capacite: 'plafonnage, cimentage, chape ; carrelage, marbre, pierre naturelle ; installation sanitaire',
    photos: ['photos/recadrages/direct-2592.webp', 'photos/recadrages/sanitaire-08.webp', 'photos/recadrages/sanitaire-06.webp'] },
  { id: 'dalle', nom: 'Dalle et égouttage', service: 'construction-neuve', capacite: 'gros œuvre',
    photos: ['photos/recadrages/garage-piscine-06.webp', 'photos/recadrages/garage-piscine-05.webp', 'photos/garage-piscine-01.webp'] },
  { id: 'annexe', nom: 'Annexe', service: 'extensions', capacite: 'gros œuvre',
    photos: ['photos/recadrages/annexe-05.webp', 'photos/annexe-07.webp', 'photos/annexe-03.webp'] },
  { id: 'terrasse', nom: 'Terrasse', service: 'exterieur', capacite: 'carrelage, marbre, pierre naturelle',
    photos: ['photos/terrasse-02.webp', 'photos/terrasse-03.webp', 'photos/exterieur-04.webp'] },
];

export const PARTIES: Partie[] = brut.map((p, i) => ({ ...p, num: i + 1, nom: fr(p.nom), capacite: fr(p.capacite) }));
export const PARTIE_DEFAUT: IdPartie = 'toiture';
export const partie = (id: IdPartie) => PARTIES.find((p) => p.id === id)!;
export const serviceDe = (p: Partie): Service | null => site.services?.find((s) => s.id === p.service) ?? null;
export const partieDuService = (id: string) => PARTIES.find((p) => p.service === id) ?? null;

/** Parties remplies pour chaque réalisation (petite maison en marge de la fiche). */
export const PARTIES_REALISATION: Record<string, IdPartie[]> = {
  'maison-brique-baie-cintree': ['dalle', 'murs'],
  'garage-et-piscine': ['dalle'],
  'annexe-brique-foncee': ['annexe'],
  'annexe-bois-terrasse': ['annexe'],
  'batiment-en-pierre': ['murs', 'toiture'],
  'salle-de-bain-sous-toiture': ['interieur'],
  'combles-amenages': ['interieur'],
  'abords-pierre-bleue': ['terrasse'],
  'terrasses-et-allees': ['terrasse'],
};

/** Les quatre groupes de réalisations (accueil et index), chacun ouvert par la maison, partie remplie. */
export const GROUPES: { id: string; nom: string; parties: IdPartie[]; fiches: string[] }[] = [
  { id: 'gros-oeuvre', nom: fr('Gros œuvre'), parties: ['dalle'], fiches: ['maison-brique-baie-cintree', 'garage-et-piscine', 'annexe-brique-foncee'] },
  { id: 'toiture-facade', nom: fr('Toiture et façade'), parties: ['toiture'], fiches: ['batiment-en-pierre', 'annexe-bois-terrasse'] },
  { id: 'interieur', nom: fr('Intérieur'), parties: ['interieur'], fiches: ['salle-de-bain-sous-toiture', 'combles-amenages'] },
  { id: 'exterieur', nom: fr('Extérieur'), parties: ['terrasse'], fiches: ['abords-pierre-bleue', 'terrasses-et-allees'] },
];
export const realisation = (slug: string) => site.realisations?.find((r) => r.slug === slug) ?? null;

/** Photos de chantier d'un service hors panneau d'accueil : une par chantier d'abord, jamais une photo floue
 *  (nettete d'actifs.json, que le chargeur ne transmet pas) ni une photo exclue du grand format. */
const floues = new Set((actifsBruts as { fichier: string; nettete?: unknown }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier));
export function photosDuService(id: string, exclure: string[], n = 4): string[] {
  const candidates = Object.values(site.actifs).filter((a) => a.services?.includes(id) && !exclure.includes(a.fichier)
    && !floues.has(a.fichier) && a.cadre !== 'exclure_grand_format');
  const vus = new Set<string | null>();
  const premiers = candidates.filter((a) => (vus.has(a.chantier) ? false : (vus.add(a.chantier), true)));
  const reste = candidates.filter((a) => !premiers.includes(a));
  return [...premiers, ...reste].slice(0, n).map((a) => a.fichier);
}
