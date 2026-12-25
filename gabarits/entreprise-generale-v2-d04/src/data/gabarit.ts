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
  // Ni la piscine (déjà tête de la fiche Garage et piscine) : un volume neuf en brique, un ouvrier au travail (jury final 3).
  services: 'photos/recadrages/exterieur-08.webp',
  // Tête de /realisations/ : un ouvrage fini (terrasse dallée et pergola), plus le gros œuvre d'annexe-02 (jury final 2).
  index: 'photos/terrasse-01.webp',
  accueil: ['photos/terrasse-02.webp', 'photos/exterieur-04.webp', 'photos/neuf-03.webp'],
};

/** Six détails du collage, dans l'ordre d'un chantier (gros œuvre, parement, bardage, baies) : uniquement les deux annexes ; mots tirés du sujet. */
export const ORBITE = [
  { src: 'photos/annexe-07.webp', mot: 'Blocs, gros œuvre', cadrage: '50% 50%' },
  { src: 'photos/annexe-06.webp', mot: 'Portique métallique', cadrage: '50% 40%' },
  { src: 'photos/annexe-03.webp', mot: 'Brique foncée, en cours', cadrage: '50% 50%' },
  { src: 'photos/annexe-01.webp', mot: 'Panneaux gris, bardage', cadrage: '60% 50%' },
  { src: 'photos/annexe-08.webp', mot: 'Bardage en bois clair', cadrage: '50% 50%' },
  { src: 'photos/recadrages/annexe-05.webp', mot: 'Baies coulissantes', cadrage: '75% 55%' },
]

/** Têtes imposées (jury final 3) : la fiche « en pierre bleue » ouvre sur une terrasse dallée, pas sur le bois composite ;
 *  Construction neuve ouvre sur la maison en brique, pas sur la piscine. */
export const TETES: Record<string, string> = { 'terrasses-et-allees': 'photos/terrasse-03.webp', 'construction-neuve': 'photos/neuf-01.webp' };
/** Postes compris (services liés) que ce chantier montre, d'après la table POSTES. */
export const postesDe = (r: Realisation): string[] => [...new Set((site.services ?? []).flatMap((s) => s.inclus ?? []).filter((i) => chantiersPoste(i).some((x) => x.slug === r.slug)))];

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

/** Appel de fin de page décliné selon le type de travaux ; le bouton présélectionne ce type dans le formulaire (/devis/?travaux=…). */
const APPELS: Record<string, [string, string]> = {
  extensions: ['Une pièce en plus ? Parlons-en.', 'Décrire mon projet d’extension'],
  'construction-neuve': ['Une maison à construire ? Parlons-en.', 'Décrire mon projet de construction'],
  renovation: ['Un bâtiment à transformer ? Parlons-en.', 'Décrire mon projet de rénovation'],
  'toiture-facade': ['Une toiture ou une façade à refaire ? Parlons-en.', 'Décrire mes travaux de toiture ou de façade'],
  interieur: ['Des travaux à l’intérieur ? Parlons-en.', 'Décrire mes travaux intérieurs'],
  exterieur: ['Des abords à aménager ? Parlons-en.', 'Décrire mes travaux extérieurs'],
};
export const appelPour = (serviceId?: string | null) => {
  const s = serviceId ? site.services?.find((x) => x.id === serviceId) : null;
  const [titre, bouton] = (s && APPELS[s.id]) ?? ['Des travaux à prévoir ? Parlons-en.', 'Décrire mon projet'];
  return { titre: fr(titre), bouton: fr(bouton), travaux: s?.nom ?? null };
};
/** Service principal d'une réalisation : celui que portent le plus de ses photos. */
export const servicePrincipal = (r: Realisation): string | null => {
  const n: Record<string, number> = {};
  r.photos?.forEach((p) => site.actifs[p]?.services?.forEach((id: string) => (n[id] = (n[id] ?? 0) + 1)));
  return Object.entries(n).sort((x, y) => y[1] - x[1])[0]?.[0] ?? null;
};

/** Phrase d'un poste compris : les réalisations publiées qui montrent CE poste. Chaque règle associe un poste (motif
 *  sur son libellé) à ce qu'une réalisation doit dire d'elle-même (titre et texte, ou sujets de ses photos) ; un poste
 *  sans règle, ou qu'aucune réalisation ne montre, n'a pas de renvoi (l'ancien « premier mot du poste » renvoyait
 *  « Toiture plate » à « Salle de bain sous toiture » et « Abords de piscine » aux abords en pierre bleue). */
const POSTES: { poste: RegExp; montre: RegExp; ou?: 'titre' | 'photos' }[] = [
  { poste: /terrassement/i, montre: /terrassement/i, ou: 'photos' },
  { poste: /dalle en béton/i, montre: /dalle (de|en) béton/i, ou: 'photos' },
  { poste: /maçonnerie/i, montre: /\bblocs\b|\bbriques?\b/i },
  { poste: /grange|bâtiments? anciens?/i, montre: /grange|bâtiment ancien|ancien bâtiment/i },
  { poste: /^transformations?/i, montre: /transformation|aménagés?/i, ou: 'titre' },
  { poste: /^annexes?$/i, montre: /annexe/i, ou: 'titre' },
  { poste: /^garages?$/i, montre: /garage/i, ou: 'titre' },
  { poste: /toiture plate/i, montre: /toit plat|toiture plate/i },
  { poste: /^isolation$/i, montre: /isolation/i },
  { poste: /bardage/i, montre: /bardage|bardée/i },
  { poste: /carrelage/i, montre: /carrel/i },
  { poste: /salle de bain/i, montre: /salle de bain/i, ou: 'titre' },
  { poste: /grenier/i, montre: /combles|grenier/i, ou: 'titre' },
  { poste: /pavage|dallage/i, montre: /pavage|dallées?\b/i },
  { poste: /^terrasse/i, montre: /terrasse/i, ou: 'titre' },
  { poste: /gabion/i, montre: /gabion/i },
  { poste: /piscine/i, montre: /piscine/i },
];
export const chantiersPoste = (poste: string): Realisation[] => {
  const regle = POSTES.find((x) => x.poste.test(poste));
  if (!regle) return [];
  const texte = (x: Realisation) => (regle.ou === 'titre' ? x.titre : regle.ou === 'photos' ? `${x.titre} ${x.texte ?? ''} ${(x.photos ?? []).map((p) => sujet(p) ?? '').join(' ')}` : `${x.titre} ${x.texte ?? ''}`).replace(/\u00A0/g, ' ');
  return (site.realisations ?? []).filter((x) => regle.montre.test(texte(x)));
};
export const phrasePoste = (poste: string): string | null => {
  const regle = POSTES.find((x) => x.poste.test(poste));
  if (!regle) return null;
  const texte = (x: Realisation) => (regle.ou === 'titre' ? x.titre : regle.ou === 'photos' ? `${x.titre} ${x.texte ?? ''} ${(x.photos ?? []).map((p) => sujet(p) ?? '').join(' ')}` : `${x.titre} ${x.texte ?? ''}`).replace(/\u00A0/g, ' ');
  const r = (site.realisations ?? []).filter((x) => regle.montre.test(texte(x)));
  return r.length ? fr(`En photos : ${r.map((x) => x.titre).join(', ')}.`) : null;
};

/** Photo d'ouverture d'une fiche : celle dont le sujet reprend le plus de mots du titre (« en pierre bleue » ouvre sur
 *  la pierre bleue, pas sur la terrasse en bois composite) ; à égalité, une photo du chantier fini, puis la plus large. */
const norme = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z]+/).filter((m) => m.length >= 4 && !['sous', 'avec', 'dans', 'pour'].includes(m)).map((m) => m.replace(/s$/, ''));
export const photoTitre = (r: Realisation, exclure: (p: string) => boolean = () => false) => {
  const mots = new Set(norme(r.titre));
  const score = (p: string) => norme(sujet(p) ?? '').filter((m) => mots.has(m)).length;
  const l = (r.photos ?? []).filter((p) => !exclure(p)).map((p, i) => ({ p, i, s: score(p) }));
  l.sort((a, b) => Number(b.s > 0) - Number(a.s > 0) || Number(!enCours(b.p)) - Number(!enCours(a.p)) || b.s - a.s || largeurMax(b.p) - largeurMax(a.p) || a.i - b.i);
  return l[0]?.p ?? null;
};

const sansAccents = (t: string | null) => (t ?? '').replace(/\u00A0/g, ' ');
export const avantTravaux = (src: string) => /^avant travaux/i.test(sansAccents(sujet(src)));
/** Trois temps d'un chantier, tirés des seules données publiées : départ (photo « avant travaux » ou texte du chantier),
 *  travaux (texte et photos en cours), résultat (photos terminées ; sinon la dernière vue « rénovée »). */
export const tempsDe = (r: Realisation) => {
  const photos = r.photos ?? [];
  const avant = photos.filter(avantTravaux);
  const cours = photos.filter((p) => enCours(p) && !avantTravaux(p));
  const fini = photos.filter((p) => !enCours(p));
  const renove = fini.length ? fini : photos.filter((p) => /rénov/i.test(sansAccents(sujet(p))));
  const coupe = (t: string) => t.replace(/^avant travaux\s*:\s*/i, '');
  // Photos de plusieurs lieux (champ `chantier` d'actifs.json) : pas de récit en temps (jury final 2, terrasses).
  const unSeul = new Set(photos.map((p) => site.actifs[p]?.chantier).filter(Boolean)).size <= 1;
  const vraiFini = fini.find((p) => !avantTravaux(p));
  return {
    depart: unSeul && avant.length ? fr(`${coupe(sansAccents(sujet(avant[0])))}.`).replace(/^./, (c) => c.toUpperCase()) : null,
    travaux: r.texte ?? null,
    nbCours: cours.length,
    // Une seule photo finie décrite (plus de légendes mises bout à bout) ; jamais une vue « en cours ».
    resultat: unSeul && vraiFini ? sansAccents(sujet(vraiFini)) : null,
    avant, cours, fini: renove,
  };
};
/** Avant, pendant, après d'un même chantier (les trois vues existent au dossier), pour la comparaison au défilement. */
export const sequenceDe = (r: Realisation) => {
  const t = tempsDe(r);
  const fin = t.fini.find((p) => !t.avant.includes(p));
  const pendant = t.cours.find((p) => p !== fin);
  return t.avant[0] && pendant && fin ? [
    { src: t.avant[0], etape: 'Avant travaux' }, { src: pendant, etape: 'Pendant le chantier' }, { src: fin, etape: enCours(fin) ? 'Dernière vue' : 'Après' },
  ] : null;
};

/** Conseils réécrits depuis exemples.json (matière fournie, aucun fait ajouté : ni délai, ni visite, ni gratuité). */
const CONSEILS = {
  vivre: { titre: 'Vivre chez soi pendant les travaux', texte: 'Pour une annexe, la structure se monte souvent dehors avant d’ouvrir le mur existant, ce qui limite la gêne dans la maison. La question se règle en préparant le chantier.' },
  ordre: { titre: 'Avant d’ouvrir le chantier', texte: 'L’ordre des travaux est fixé avec vous et les démarches nécessaires sont passées en revue, comme un permis quand il est requis. Chacun sait ce qui arrive, dans quel ordre, et qui intervient.' },
  fin: { titre: 'Le tour de fin de chantier', texte: 'À la fin, on fait le tour des travaux avec vous, pièce par pièce. Ce qui reste à reprendre est noté et traité avant de considérer le chantier comme terminé.' },
  demande: { titre: 'Préparer sa demande', texte: 'Rassemblez les plans s’il y en a, quelques photos de l’existant et vos priorités : une demande précise permet un chiffrage poste par poste.' },
} as const;
type Conseil = { titre: string; texte: string };
const PAR_TYPE: Record<string, keyof typeof CONSEILS> = { extension: 'vivre', renovation: 'demande', neuf: 'ordre', interieur: 'fin' };
const PAR_SERVICE: Record<string, keyof typeof CONSEILS> = {
  extensions: 'vivre', renovation: 'ordre', 'toiture-facade': 'demande', 'construction-neuve': 'ordre', interieur: 'fin', exterieur: 'demande',
};
const conseil = (k?: keyof typeof CONSEILS): Conseil | null => (k ? { titre: fr(CONSEILS[k].titre), texte: fr(CONSEILS[k].texte) } : null);
export const conseilType = (t: string | null) => conseil(t ? PAR_TYPE[t] : undefined);
export const conseilService = (id: string) => conseil(PAR_SERVICE[id]);

/** Réponse de la FAQ sur le suivi du chantier (donnée publiée, reprise telle quelle). */
export const suiviChantier = site.faq?.find((f) => /qui suit/i.test(f.q ?? '')) ?? null;
