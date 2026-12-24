// Contenu propre au gabarit d15 « Ce qui ne se voit plus » : repères de la coupe, strates de l'accueil, inclus liés à
// leurs photos, capacités par service. Les faits (noms, inclus, titres) viennent de site.ts ; ici, la voix et
// l'affectation des photos (vérifiée sur actifs.json).
import { site } from './site';
import { enCours } from './metier';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

export interface Repere { id: string; libelle: string }

export const ACTION = fr('Décrire mon projet de construction');

export const reperes: Repere[] = [
  { id: 'en-facade', libelle: 'en façade' },
  { id: 'sous-le-parement', libelle: 'sous le parement' },
  { id: 'sol', libelle: 'sol' },
  { id: 'sous-la-dalle', libelle: 'sous la dalle' },
  { id: 'fond-de-fouille', libelle: 'en fond de fouille' },
];

export const ouverture = {
  titre: fr('Fondations, dalles et maçonnerie à Malonne'),
  sousTitre: fr('Terrassement, égouttage, dalle en béton, maçonnerie en blocs, briques et pierre : ce qu’on ne voit plus une fois la maison finie.'),
  photo: 'photos/neuf-04.webp',
};

const grosOeuvre = site.services?.find((s) => s.id === 'construction-neuve') ?? null;
/** Inclus du gros œuvre repris mot à mot ; null si le service ou l'entrée disparaît des données. */
const inclus = (debut: string) => grosOeuvre?.inclus?.find((i) => i.startsWith(debut)) ?? null;
export const serviceGrosOeuvre = grosOeuvre;

export interface Strate { id: string; repere: string | null; titres: string[]; texte: string; photo: string; profondeur: 1 | 2 | 3 | 4 | 5 }
const strate = (s: Omit<Strate, 'titres' | 'texte'> & { titres: (string | null)[]; texte: string }): Strate =>
  ({ ...s, titres: s.titres.filter((t): t is string => Boolean(t)), texte: fr(s.texte) });

export const auDessus: Strate[] = [
  strate({ id: 'sous-le-parement', repere: 'sous le parement', titres: [inclus('Maçonnerie')], profondeur: 1, photo: 'photos/annexe-07.webp',
    texte: 'Le parement habille la façade. Derrière lui, les blocs et l’acier montent les murs et portent tout le reste.' }),
];
export const trait = {
  titre: fr('Niveau du sol'),
  texte: fr('Sous ce trait, chaque ouvrage sera recouvert. C’est le moment de le regarder.'),
};
export const dessous: Strate[] = [
  strate({ id: 'sous-la-dalle', repere: 'sous la dalle', titres: [inclus('Dalle'), inclus('Travaux d’égouttage') ?? inclus("Travaux d'égouttage")], profondeur: 2, photo: 'photos/recadrages/garage-piscine-06.webp',
    texte: 'Les attentes d’évacuation sortent du béton frais : le chemin de l’eau se décide avant que la dalle ne ferme le passage.' }),
  strate({ id: 'fondations', repere: null, titres: ['Les fondations'], profondeur: 3, photo: 'photos/garage-piscine-04.webp',
    texte: 'Les premiers blocs se posent ici, bien avant qu’il soit question de façade ou de finitions.' }),
  strate({ id: 'fond-de-fouille', repere: 'en fond de fouille', titres: [inclus('Terrassement')], profondeur: 4, photo: 'photos/recadrages/garage-piscine-05.webp',
    texte: 'Tout commence par un creux : on terrasse, on met de niveau, on plante les piquets. Ensuite seulement, on remonte.' }),
];

/** Sujet d'actifs.json sans les notes entre parenthèses. */
export const sujetPhoto = (src: string) => {
  const s = site.actifs[src]?.sujet;
  return s ? fr(s.replace(/\s*\([^)]*\)/g, '')) : null;
};
export const realisationDe = (src: string): Realisation | null => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;
export const statutPhoto = (src: string) => (enCours(src) ? 'en cours' : null);

/** Largeur maximale d'affichage : largeur_max d'actifs.json, 600 px pour les intérieurs, 720 px pour une photo floue. */
export const largeurAffichee = (src: string, plafond = 1600) => {
  const a = site.actifs[src];
  const interieur = a?.services?.includes('interieur') ?? false;
  return Math.min(plafond, a?.largeur_max ?? plafond, interieur ? 600 : plafond, a?.floue ? 720 : plafond);
};
/** Première photo nette de la réalisation, sinon la première (affichée en petit). */
export const photoBande = (r: Realisation) => r.photos?.find((p) => !site.actifs[p]?.floue) ?? r.photos?.[0] ?? null;

/** Chemin de photo à partir de son identifiant (recadrage compris). */
const chemin = (id: string) => Object.keys(site.actifs).find((k) => k.endsWith(`/${id}.webp`)) ?? null;

export interface BandeInclus { noms: string[]; photo: string | null }
/** Photo liée à un inclus (début du libellé → identifiant). Deux libellés au même identifiant partagent la bande. */
const PHOTOS_INCLUS: [string, string][] = [
  ['Terrassement', 'garage-piscine-05'], ['Travaux d', 'garage-piscine-06'], ['Dalle', 'garage-piscine-06'], ['Maçonnerie', 'annexe-07'],
  ['Rénovation de grange', 'transformation-03'], ['Ouverture de baies', 'transformation-04'], ['Transformations', 'transformation-07'],
  ['Annexes', 'annexe-04'], ['Garages', 'garage-piscine-03'],
  ['Isolation intérieure', ''], ['Isolation', 'transformation-02'], ['Bardage', 'annexe-05'],
  ['Pose et finitions', 'transformation-05'], ['Cloisons', 'renovation-05'], ['Salle de bain', 'sanitaire-06'], ['Aménagement de grenier', 'renovation-03'],
  ['Pavage', 'exterieur-05'], ['Terrasse en', 'terrasse-03'], ['Murets', 'terrasse-02'], ['Abords', 'garage-piscine-08'],
];
export const bandesDe = (s: Service): BandeInclus[] => {
  const bandes: BandeInclus[] = [];
  for (const nom of s.inclus ?? []) {
    const id = PHOTOS_INCLUS.find(([d]) => nom.replace('’', "'").startsWith(d))?.[1];
    const photo = id ? chemin(id) : null;
    const meme = photo ? bandes.find((b) => b.photo === photo) : null;
    if (meme) meme.noms.push(nom);
    else bandes.push({ noms: [nom], photo });
  }
  return bandes;
};

/** Capacité entrepreneuriale enregistrée (BCE) qui correspond au service ; affichée seulement si les données la listent. */
const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre'],
  renovation: ['entreprise générale'],
  extensions: ['gros œuvre', 'menuiserie générale'],
  'toiture-facade': ['toiture, étanchéité'],
  interieur: ['carrelage, marbre, pierre naturelle', 'plafonnage, cimentage, chape', 'menuiserie générale'],
  exterieur: ['carrelage, marbre, pierre naturelle'],
};
const capacites = site.certifications?.find((c) => c.nom.startsWith('Capacités')) ?? null;
export const capacitesDe = (s: Service) =>
  (CAPACITES[s.id] ?? []).filter((c) => capacites?.detail?.replace(/\u00A0/g, ' ').includes(c));
export const listeCapacites = (capacites?.detail?.replace(/\u00A0/g, ' ').split(/\s*:\s*/)[1] ?? '')
  .split(/\s*;\s*/).filter(Boolean).map((c) => fr(c));
export const depuisCapacites = capacites?.detail?.match(/depuis le [^:]*?\d{4}/)?.[0] ?? null;

/** Méthode de l'accueil dans la voix de la coupe (mêmes faits que donnees.json ; la page devis garde le texte d'origine). */
const METHODE_VOIX: Record<string, string> = {
  'Échange': 'Vous racontez le projet, nous disons ce que nous en pensons.',
  Devis: 'Vous le recevez clair, détaillé et gratuit.',
  Chantier: 'Eric Depasse y passe chaque jour et vérifie chaque couche avant la suivante.',
};
export const methodeAccueil = site.methode?.map((m) => ({ titre: m.titre, texte: METHODE_VOIX[m.titre] ? fr(METHODE_VOIX[m.titre]) : m.texte })) ?? null;

/** Teinte d'une bande i sur n (pages intérieures) : la terre fonce d'une bande à la suivante, de terre-1 à terre-5.
 *  Chaque bande est unie (on voit les couches) ; un fin filet clair marque le passage d'une couche à l'autre. */
export const teinte = (i: number, n: number) => {
  const p = n <= 1 ? 0 : Math.round((i / (n - 1)) * 100);
  return `--fond-strate: color-mix(in oklab, var(--terre-1), var(--terre-5) ${p}%)`;
};
/** Statut lisible d'une photo pour un repère de bande : lu dans actifs.json (phase), jamais dans realisations[].photos. */
export const etatPhoto = (src: string) => (enCours(src) ? 'en cours' : site.actifs[src]?.phase === 'fini' ? 'fini' : null);
/** État d'une photo en tête de légende (pages intérieures) : « En cours », « Fini » ou null, lu dans actifs.json. */
export const etatLegende = (src: string) => { const x = /^avant travaux/i.test(site.actifs[src]?.sujet ?? '') ? null : etatPhoto(src); return x ? x[0].toUpperCase() + x.slice(1) : null; };
