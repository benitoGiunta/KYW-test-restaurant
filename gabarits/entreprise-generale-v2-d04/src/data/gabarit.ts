// Réglages propres au gabarit « Le nom en façade » : ce qui change d'un client à l'autre se règle ici.
import { site, e } from './site';
import { fondateur, sujet, enCours } from './metier';
import { fr, de } from '../lib/fr';
import type { Realisation } from './types';

/** Nom peint sur l'enseigne : la raison sociale sans « Entreprise ». */
export const enseigne = e.nom.replace(/^entreprise\s+/i, '');
export const commune = e.adresse?.commune ?? null;
export const accrocheMetier = fr(commune ? `Extensions et annexes à ${commune}` : 'Extensions et annexes');
export const sousTitre = fr(`Annexes, garages, toitures plates et bardage bois : l’entreprise générale ${fondateur ? de(fondateur.nom) : ''}.`);
export const CTA = fr('Décrire mon projet d’extension');

export const PHOTOS = {
  ouverture: 'photos/recadrages/annexe-05.webp',
  services: 'photos/recadrages/garage-piscine-08.webp',
  index: 'photos/recadrages/annexe-02.webp',
  accueil: ['photos/terrasse-02.webp', 'photos/exterieur-04.webp', 'photos/neuf-03.webp'],
};

/** Six détails du collage : uniquement les deux réalisations d'annexe ; mots tirés du sujet de chaque photo. */
export const ORBITE = [
  { src: 'photos/annexe-08.webp', mot: 'Bardage en bois clair', cadrage: '50% 50%' },
  { src: 'photos/annexe-01.webp', mot: 'Panneaux gris, en construction', cadrage: '60% 50%' },
  { src: 'photos/recadrages/annexe-05.webp', mot: 'Baies coulissantes', cadrage: '75% 55%' },
  { src: 'photos/annexe-07.webp', mot: 'Blocs, gros œuvre', cadrage: '50% 50%' },
  { src: 'photos/annexe-06.webp', mot: 'Portique métallique, gros œuvre', cadrage: '50% 40%' },
  { src: 'photos/annexe-03.webp', mot: 'Brique foncée, en cours', cadrage: '50% 50%' },
];

export const realisationDe = (src: string) => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;

/** Légende : sujet de la photo, et « en cours » quand le sujet ne le dit pas déjà. */
export const legendeVue = (src: string) => {
  const s = sujet(src);
  if (!s) return null;
  return enCours(src) && !/gros œuvre|en cours|en construction|chantier|avant travaux/i.test(s.replace(/\u00A0/g, ' ')) ? `${s}, en cours` : s;
};

/** Photo qui représente une réalisation : terminée, sinon la première qui ne montre pas un début de chantier. */
export const vueDe = (r: Realisation) =>
  r.photos?.find((p) => !enCours(p)) ??
  r.photos?.find((p) => !/avant travaux|chantier|terrassement|coffrage|gros œuvre|dalle|fondations/i.test((sujet(p) ?? '').replace(/\u00A0/g, ' '))) ??
  r.photos?.[0] ?? null;

/** Plafond d'affichage : largeur_max d'actifs.json, et 640 px pour les intérieurs. */
export const interieur = (src: string) => /sanitaire|renovation-|direct-2592/.test(src);
export const largeurMax = (src: string) => Math.min(site.actifs[src]?.largeur_max ?? 1200, interieur(src) ? 640 : Infinity);

/** Capacités enregistrées à la BCE qui correspondent à un service (filtrées sur le texte publié). */
const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre', 'entreprise générale'],
  renovation: ['entreprise générale', 'menuiserie et vitrerie'],
  extensions: ['gros œuvre', 'entreprise générale'],
  'toiture-facade': ['toiture, étanchéité'],
  interieur: ['plafonnage, cimentage, chape', 'carrelage, marbre, pierre naturelle', 'menuiserie générale', 'finition'],
  exterieur: ['carrelage, marbre, pierre naturelle'],
};
export const capacitesDe = (id: string): string[] => {
  const texte = (site.certifications?.map((c) => c.detail ?? '').join(' ; ') ?? '').replace(/\u00A0/g, ' ');
  return (CAPACITES[id] ?? []).filter((c) => texte.includes(c));
};

/** Conseils réécrits depuis exemples.json (matière fournie, aucun fait ajouté : ni délai, ni visite, ni gratuité). */
const CONSEILS = {
  vivre: { titre: 'Vivre chez soi pendant les travaux', texte: 'Pour une annexe, la structure se monte souvent dehors avant d’ouvrir le mur existant, ce qui limite la gêne dans la maison. La question se règle en préparant le chantier.' },
  tva: { titre: 'TVA réduite en rénovation', texte: 'Certains travaux de rénovation d’une habitation peuvent bénéficier d’un taux de TVA réduit. Les conditions se vérifient sur le site du SPF Finances, avant de signer le devis.' },
  ordre: { titre: 'Avant d’ouvrir le chantier', texte: 'L’ordre des travaux est fixé avec vous et les démarches nécessaires sont passées en revue, comme un permis quand il est requis. Chacun sait ce qui arrive, dans quel ordre, et qui intervient.' },
  fin: { titre: 'Le tour de fin de chantier', texte: 'À la fin, on fait le tour des travaux avec vous, pièce par pièce. Ce qui reste à reprendre est noté et traité avant de considérer le chantier comme terminé.' },
  demande: { titre: 'Préparer sa demande', texte: 'Rassemblez les plans s’il y en a, quelques photos de l’existant et vos priorités : une demande précise permet un chiffrage poste par poste.' },
} as const;
type Conseil = { titre: string; texte: string };
const PAR_TYPE: Record<string, keyof typeof CONSEILS> = { extension: 'vivre', renovation: 'tva', neuf: 'ordre', interieur: 'fin' };
const PAR_SERVICE: Record<string, keyof typeof CONSEILS> = {
  extensions: 'vivre', renovation: 'tva', 'toiture-facade': 'tva', 'construction-neuve': 'ordre', interieur: 'fin', exterieur: 'demande',
};
const conseil = (k?: keyof typeof CONSEILS): Conseil | null => (k ? { titre: fr(CONSEILS[k].titre), texte: fr(CONSEILS[k].texte) } : null);
export const conseilType = (t: string | null) => conseil(t ? PAR_TYPE[t] : undefined);
export const conseilService = (id: string) => conseil(PAR_SERVICE[id]);

/** Réponse de la FAQ sur le suivi du chantier (donnée publiée, reprise telle quelle). */
export const suiviChantier = site.faq?.find((f) => /qui suit/i.test(f.q ?? '')) ?? null;
