// Voix de la direction d03 (C2, éditorial et narratif) : textes affichés qui ne sont pas des données, et aides
// propres à l'index (libellés, légendes, ratios des photos). Aucun fait sur le client n'est écrit ici.
import type { ImageMetadata } from 'astro';
import { site } from './site';
import { enCours, libelleType } from './metier';
import { fr } from '../lib/fr';
import { legendeCourte as courteSocle } from './legendes';
import type { Realisation } from './types';

const fichiers = import.meta.glob<{ default: ImageMetadata }>('../photos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });
/** Proportions réelles d'une photo et largeur d'affichage maximale (actifs.json). */
export function cote(src: string): { ratio: number; max: number } {
  const meta = fichiers[`../${src.replace(/^\.?\//, '')}`]?.default;
  // Consigne du cahier : une photo d'intérieur n'est jamais affichée au-delà de 640 px.
  const interieur = site.actifs[src]?.services?.includes('interieur') ? 640 : Infinity;
  const max = Math.min(site.actifs[src]?.largeur_max ?? Infinity, meta?.width ?? 640, interieur);
  return { ratio: meta ? meta.width / meta.height : 1.5, max };
}

/** « en cours » seulement sur une photo de chantier (type `chantier`) : une vue d'ouvrage marquée `en_cours` pour des
 *  abords en terre ou un sol brut montre un ouvrage posé (revue de collection, défaut commun 2). */
// Jury final 3 : toute photo en phase en_cours se dit en cours (cahier), pas seulement le type « chantier ».
const chantierEnCours = (src: string) => enCours(src);
/** Légende : sujet d'actifs.json sans les notes internes, avec « en cours » pour toute photo de chantier. */
export function legendeCourte(src: string): string {
  const s = (site.actifs[src]?.sujet ?? '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/, cadrage vertical[^;]*/i, '')
    .replace(/gros œuvre terminé/i, 'gros œuvre')
    .replace(/,\s*feuilles et outils sur le chantier/i, '')
    .replace(/\s+;/g, ' ;')
    .trim();
  const dit = /gros œuvre|en cours|en construction|avant travaux|clos et couvert/i.test(s);
  return fr(chantierEnCours(src) && !dit ? `${s}, en cours` : s);
}

/** Identifiant d'une photo (nom de fichier sans dossier ni extension). */
export const idPhoto = (src: string) => src.split('/').pop()!.replace(/\.\w+$/, '');
/** Légende de métier affichée sous la photo (étape, matériau), tirée du sujet d'actifs.json ; le sujet complet
 *  reste dans l'attribut alt. « en cours » est ajouté selon `phase`. */
const LEGENDES: Record<string, string> = {
  'annexe-01': 'Bardage bois et panneaux gris', 'annexe-05': 'Baies coulissantes et terrasse', 'annexe-08': 'Angle du bardage en bois clair',
  'annexe-07': 'Gros œuvre : blocs et acier', 'annexe-06': 'Gros œuvre : portique métallique', 'annexe-02': 'Annexe en U, brique foncée',
  'annexe-03': 'Volume d’angle en brique', 'annexe-04': 'Façade jardin en brique foncée',
  'neuf-05': 'Gros œuvre : pignons en blocs', 'neuf-04': 'Arche coffrée et armée', 'neuf-01': 'Baie cintrée, menuiseries posées',
  'neuf-03': 'Entrée encadrée de pierre bleue', 'neuf-07': 'Façade arrière, baies en retrait', 'neuf-02': 'Pignon et porte de garage',
  'transformation-01': 'La grange avant travaux', 'transformation-02': 'Isolation de la façade', 'transformation-03': 'Parement en pierre, pignon vitré',
  'exterieur-01': 'Muret en blocs, allée pavée', 'exterieur-03': 'Perron en pierre bleue', 'exterieur-04': 'Marches et palier en pierre bleue',
  'exterieur-05': 'Pavage en pierre bleue',
  'sanitaire-06': 'Baignoire et vasque sous toiture', 'sanitaire-05': 'Tablier carrelé noir et mosaïque', 'sanitaire-08': 'Meuble vasque en chêne',
  'sanitaire-04': 'Douche carrelée de noir',
  'garage-piscine-05': 'Terrassement et implantation', 'garage-piscine-04': 'Travail des fondations', 'garage-piscine-06': 'Dalle de béton coulée',
  'garage-piscine-07': 'Élévation en blocs', 'garage-piscine-08': 'Piscine et plage en carreaux clairs',
  'terrasse-01': 'Terrasse composite sur deux niveaux', 'terrasse-02': 'Dalles grises et mur en gabions', 'terrasse-03': 'Terrasse dallée sous pergola',
  'terrasse-07': 'Escalier en pierre bleue', 'terrasse-05': 'Allée en pierre bleue',
  'renovation-01': 'Palier et salle de bain', 'renovation-03': 'Combles sous fenêtre de toit', 'renovation-05': 'Sous-pente en plaques de plâtre',
  'renovation-02': 'Parquet posé',
};
/** Légende visible : courte, de métier, sans état ni compte de photos (passe défauts communs). */
export function legende(src: string): string {
  return fr(LEGENDES[idPhoto(src)] ?? courteSocle(src, site.actifs[src]?.sujet) ?? '');
}

export const num = (i: number) => String(i).padStart(2, '0');
export const nbPhotos = (n: number) => `${n}\u00A0photo${n > 1 ? 's' : ''}`;
const EN_LETTRES = ['Zéro', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze'];
export const enLettres = (n: number) => EN_LETTRES[n] ?? String(n);

/** Vue finie d'abord (jury 1) : photos placées en tête de chaque réalisation, le reste suit l'ordre des données. */
const ORDRE: Record<string, string[]> = {
  'terrasses-et-allees': ['terrasse-03', 'terrasse-05', 'terrasse-02', 'terrasse-01'],
  'annexe-bois-terrasse': ['annexe-05', 'annexe-08'],
  'annexe-brique-foncee': ['annexe-04', 'annexe-03', 'annexe-02'],
  'maison-brique-baie-cintree': ['neuf-01', 'neuf-03', 'neuf-07', 'neuf-02'],
  'abords-pierre-bleue': ['exterieur-04', 'exterieur-05', 'exterieur-01'],
  'salle-de-bain-sous-toiture': ['sanitaire-04'],
  'garage-et-piscine': ['garage-piscine-08'],
  'combles-amenages': ['renovation-03', 'renovation-01'],
};
/** Ligne ouverte de l'accueil (matrice : sujet « réalisation », jury 1 : un ouvrage fini) : les terrasses et allées,
 *  terrasse dallée sous pergola en tête (terrasse-01 est floue) ; l'escalier en cours en fin de bande. Elle ouvre l'index (numéro 01). */
export const OUVERTURE = {
  slug: 'terrasses-et-allees',
  photo: 'photos/terrasse-03.webp',
  fin: ['photos/terrasse-07.webp'],
};
const brutes: Realisation[] = site.realisations ?? [];
export const realisations: Realisation[] = [...brutes.filter((r) => r.slug === OUVERTURE.slug), ...brutes.filter((r) => r.slug !== OUVERTURE.slug)];
/** Vues finies sur le total (colonne d'état de l'index). */
export const finies = (r: Realisation) => (r.photos ?? []).filter((p) => site.actifs[p]?.phase === 'fini').length;
/** Numéro d'une réalisation dans l'index (identique sur toutes les pages). */
export const rang = (r: Realisation) => num(realisations.findIndex((x) => x.slug === r.slug) + 1);
/** Jury final 2 (F0) : plus d'état « en cours / terminé » (chantiers_en_cours est null, groupes illustratifs). */
export const vueDe = (r: Realisation) => { const c = VIGNETTES[r.slug]; return (c && (r.photos ?? []).find((p) => idPhoto(p) === c.id)) || photosDe(r)[0] || null; };
export const metaDe = (r: Realisation) => [libelleType(r.type)].filter(Boolean) as string[];
/** Fiches aux photos d'intérieur sous-exposées : éclaircies à l'affichage. */
export const SOMBRES = ['combles-amenages', 'salle-de-bain-sous-toiture'];

/** Photos dans l'ordre des données ; `tete` (photo d'ouverture du cahier) passe devant, `fin` passe derrière. */
export function photosDe(r: Realisation, tete?: string, fin: string[] = []): string[] {
  const brut = r.photos ?? [];
  const avant = (ORDRE[r.slug] ?? []).map((id) => brut.find((x) => idPhoto(x) === id)).filter(Boolean) as string[];
  const p = [...avant, ...brut.filter((x) => !avant.includes(x))];
  const debut = tete && p.includes(tete) ? [tete, ...p.filter((x) => x !== tete)] : p;
  return [...debut.filter((x) => !fin.includes(x)), ...fin.filter((x) => debut.includes(x))];
}
/** Vignette d'une ligne fermée (jury 2) : la vue la plus lisible à 144 x 96, recadrée sur son sujet ; `eclaircir`
 *  pour les intérieurs sombres. Sans entrée : la première vue. */
export const VIGNETTES: Record<string, { id: string; pos?: string; eclaircir?: boolean }> = {
  'salle-de-bain-sous-toiture': { id: 'sanitaire-04', pos: '50% 50%' }, // passe défauts communs : vue « fini »
  'combles-amenages': { id: 'renovation-03', pos: '50% 30%', eclaircir: true },
  'batiment-en-pierre': { id: 'transformation-03', pos: '50% 30%', eclaircir: true },
};
/** Photos qui n'apparaissent sur l'accueil que dans leur ligne ouverte. */
export const RESERVEES = ['photos/recadrages/annexe-05.webp', 'photos/neuf-01.webp'];

/** Inclus d'un service → photos qui le montrent (sur le sujet d'actifs.json). Sans entrée : ligne sans photo. */
export const MOTIFS: Record<string, RegExp> = {
  'Terrassement': /terrassement|fouilles/i,
  'égouttage': /évacuations/i,
  'Dalle en béton': /dalle de béton|treillis/i,
  'Maçonnerie': /brique|blocs/i,
  'Rénovation de grange': /grange/i,
  'Ouverture de baies': /mur porteur/i,
  'Transformations': /combles|pignon vitré/i,
  'Annexes': /annexe/i,
  'Garages': /garage/i,
  'EPDM': /toit plat/i,
  'Isolation': /isolation/i,
  'Bardage': /bardage/i,
  'carrelage': /carrelage|carrelée/i,
  'Cloisons': /enduits|plaques de plâtre/i,
  'Salle de bain': /salle de bain|douche|baignoire|vasque/i,
  'grenier': /combles|sous-pente|sous toiture/i,
  'Pavage': /pavage|pavés|allée|dallage/i,
  'Terrasse': /terrasse/i,
  'gabion': /muret|gabion/i,
  'piscine': /piscine/i,
};

/** Capacités enregistrées citées par service ; chaque libellé n'est affiché que s'il figure dans les garanties. */
const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre'],
  renovation: ['entreprise générale'],
  extensions: ['gros œuvre', 'entreprise générale'],
  'toiture-facade': ['toiture, étanchéité'],
  interieur: ['carrelage, marbre, pierre naturelle', 'plafonnage, cimentage, chape'],
  exterieur: ['entreprise générale'],
};
export function capacitesDe(serviceId: string): string[] {
  const texte = (site.certifications ?? []).map((g) => g.detail ?? '').join(' ');
  return (CAPACITES[serviceId] ?? []).map((c) => fr(c)).filter((c) => texte.includes(c));
}

const V = {
  h1: (n: number, commune: string | null) => `${enLettres(n)} réalisations d’une entreprise générale${commune ? ` de ${commune}` : ''}`,
  sousTitre: 'Construction neuve, rénovation, extensions et intérieurs : choisissez une ligne pour voir le chantier.',
  ouvrir: 'Ouvrir une réalisation',
  suivant: 'Chantier suivant',
  ouvrirFiche: 'Ouvrir la réalisation',
  decrire: 'Décrire mon projet',
  projetLigne: 'Votre projet',
  projetMeta: 'À remplir : vos travaux, votre commune, votre délai',
  services: 'Ce que nous prenons en charge',
  methode: 'Comment un chantier se déroule',
  devisTitre: 'Et chez vous, que voulez-vous changer ?',
  devisTexte: 'Une maison, une annexe, une salle de bain : racontez-nous ce qui doit changer, avec vos mots.',
};
export const voix = Object.fromEntries(
  Object.entries(V).map(([k, v]) => [k, typeof v === 'string' ? fr(v) : v]),
) as typeof V;
