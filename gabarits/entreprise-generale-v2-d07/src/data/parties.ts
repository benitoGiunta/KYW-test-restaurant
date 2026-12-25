// Les six parties de la maison : une seule liste pour le dessin, les pastilles, les boutons, les panneaux et le devis.
// Ordre = ordre d'activation au défilement : « toiture » au repos (0 %), « intérieur » à 50 %, « annexe » à 100 %
// (jury 1 : terrasse 5, annexe 6, la consigne prévaut sur la signature du cahier).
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
  court: string; // libellé des boutons (rangée compacte)
  service: string; // id dans donnees.json
  photos: string[]; // chemins d'actifs.json, deux (panneau de l'accueil)
  capacite: string; // capacité enregistrée à la BCE (certifications de donnees.json)
}

const brut: Omit<Partie, 'num'>[] = [
  { id: 'toiture', court: 'Toiture', nom: 'Toiture, isolation et façade', service: 'toiture-facade', capacite: 'toiture, étanchéité',
    photos: ['photos/recadrages/transformation-01.webp', 'photos/recadrages/transformation-03.webp'] },
  { id: 'murs', court: 'Rénovation', nom: 'Rénovation et transformations', service: 'renovation', capacite: 'entreprise générale',
    photos: ['photos/recadrages/transformation-04.webp', 'photos/recadrages/transformation-02.webp'] } /* final3 : une preuve de rénovation (grange), plus la maison neuve */,
  { id: 'interieur', court: 'Intérieur', nom: 'Aménagements intérieurs', service: 'interieur', capacite: 'plafonnage, cimentage, chape ; carrelage, marbre, pierre naturelle ; installation sanitaire',
    photos: ['photos/recadrages/direct-2592.webp', 'photos/recadrages/sanitaire-08.webp'] },
  { id: 'dalle', court: 'Gros œuvre', nom: 'Construction neuve et gros œuvre', service: 'construction-neuve', capacite: 'gros œuvre',
    photos: ['photos/recadrages/garage-piscine-05.webp', 'photos/recadrages/garage-piscine-06.webp'] },
  { id: 'terrasse', court: 'Terrasse', nom: 'Aménagements extérieurs', service: 'exterieur', capacite: 'carrelage, marbre, pierre naturelle',
    photos: ['photos/terrasse-02.webp', 'photos/terrasse-03.webp'] },
  { id: 'annexe', court: 'Annexe', nom: 'Extensions et annexes', service: 'extensions', capacite: 'gros œuvre',
    photos: ['photos/annexe-07.webp', 'photos/annexe-04.webp'] } /* JURY-final2 : un seul chantier (brique foncée), plus de faux avant-après avec l'annexe en bois */,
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

/** Réalisations rangées par partie (accueil, index) : une fiche dans une seule partie, celle qu'elle montre le mieux. */
const FICHES_PAR_PARTIE: Record<IdPartie, string[]> = {
  // Jury 2 : la maison en brique (construction neuve) rejoint la dalle (service construction neuve et gros œuvre) ; la
  // grange (« Transformation d'un bâtiment en pierre ») passe sous Murs (rénovation et transformations). Aucune fiche
  // n'a la toiture pour sujet principal : le groupe renvoie à la grange, rangée sous Murs, au lieu d'inventer.
  toiture: [], murs: ['batiment-en-pierre'], interieur: ['salle-de-bain-sous-toiture', 'combles-amenages'],
  dalle: ['garage-et-piscine', 'maison-brique-baie-cintree'], terrasse: ['terrasses-et-allees', 'abords-pierre-bleue'], annexe: ['annexe-bois-terrasse', 'annexe-brique-foncee'],
};
export const GROUPES: { id: IdPartie; nom: string; parties: IdPartie[]; fiches: string[] }[] =
  brut.map((p) => ({ id: p.id, nom: fr(p.nom), parties: [p.id], fiches: FICHES_PAR_PARTIE[p.id] }));
/** Couverture d'une fiche : la photo la plus finie (jamais un gros plan ni un « avant travaux »). */
const COUVERTURES: Record<string, string> = {
  'batiment-en-pierre': 'transformation-03', 'maison-brique-baie-cintree': 'neuf-01', 'salle-de-bain-sous-toiture': 'sanitaire-06',
  'combles-amenages': 'renovation-01', 'garage-et-piscine': 'garage-piscine-08', 'terrasses-et-allees': 'terrasse-01',
  'abords-pierre-bleue': 'exterieur-05', 'annexe-bois-terrasse': 'annexe-05', 'annexe-brique-foncee': 'annexe-02',
};
/** Accueil, « Sur nos chantiers, partie par partie » : une grande photo par partie, hors photos des panneaux. */
export const PHOTOS_ACCUEIL: Record<IdPartie, string> = {
  toiture: 'photos/recadrages/transformation-08.webp', murs: 'photos/recadrages/transformation-02.webp', interieur: 'photos/recadrages/sanitaire-06.webp',
  dalle: 'photos/recadrages/garage-piscine-08.webp', terrasse: 'photos/terrasse-01.webp', annexe: 'photos/recadrages/annexe-02.webp',
};
export const couverture = (r: { slug: string; photos?: string[] | null }) =>
  r.photos?.find((p) => p.endsWith(`/${COUVERTURES[r.slug]}.webp`)) ?? r.photos?.find((p) => site.actifs[p]?.phase !== 'en_cours') ?? r.photos?.[0] ?? null;
/** La fiche d'une photo (jury 2 : une carte ne renvoie qu'au chantier que montre sa photo). */
export const ficheDe = (src: string) => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;
export const realisation = (slug: string) => site.realisations?.find((r) => r.slug === slug) ?? null;

/** Photos de chantier d'un service hors panneau d'accueil : une par chantier d'abord, jamais une photo floue
 *  (nettete d'actifs.json, que le chargeur ne transmet pas) ni une photo exclue du grand format. */
const floues = new Set((actifsBruts as { fichier: string; nettete?: unknown }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier));
export function photosDuService(id: string, exclure: string[], n = 4): string[] {
  const candidates = Object.values(site.actifs).filter((a) => a.services?.includes(id) && !exclure.includes(a.fichier)
    && !floues.has(a.fichier) && a.cadre !== 'exclure_grand_format' && (a.largeur_max ?? 1200) >= 800);
  const vus = new Set<string | null>();
  const premiers = candidates.filter((a) => (vus.has(a.chantier) ? false : (vus.add(a.chantier), true)));
  const reste = candidates.filter((a) => !premiers.includes(a));
  return [...premiers, ...reste].slice(0, n).map((a) => a.fichier);
}
