// La demande « une question à la fois » : questions (dans l'ordre de devis.champs), choix, encart photo par type,
// capacité enregistrée par service. Seul endroit à adapter pour une autre entreprise.
import { site } from './site';
import { fr } from '../lib/fr';
import type { Champ, Realisation } from './types';
import { servicesDe } from './metier';
import { champ as champSocle } from './charger';

export const AUTRE = 'Autre';
export const CHOIX = [...(site.services ?? []).map((s) => s.nom), AUTRE];

const champ = (nom: string, libelle: string, type: Champ['type'], obligatoire: boolean, extra: Partial<Champ> = {}): Champ =>
  ({ nom, libelle: fr(libelle), type, obligatoire, ...extra }) as Champ;

/** Les six premières entrées sont les six questions ; les suivantes s'affichent avec le récapitulatif. */
export const CHAMPS: Champ[] = [
  champ('type_travaux', 'Quels travaux ?', 'radio', true, { options: CHOIX }),
  champ('commune', 'Dans quelle commune ?', 'commune', true, { autocomplete: 'address-level2' }),
  champ('surface', 'Quelle surface, en mètres carrés ?', 'nombre', false, { min: 1, aide: fr('Une estimation suffit.') } as Partial<Champ>),
  // Budget et échéance : les tuiles du socle (charger.ts, mêmes fourchettes pour tous les gabarits du métier).
  champ('budget', 'Quel budget envisagez-vous ?', 'radio', false, { options: champSocle('budget', false)?.options ?? [] }),
  champ('echeance', 'Pour quand ?', 'radio', false, { options: champSocle('echeance', false)?.options ?? [] }),
  champ('message', 'Des plans, des photos, un détail à dire ?', 'message', false, { aide: fr('Décrivez-les ici ; les fichiers s’envoient ensuite par e-mail, en réponse à notre retour.') }),
  champ('nom', 'Votre nom', 'texte', true, { autocomplete: 'name' }),
  champ('telephone', 'Votre téléphone', 'tel', true, { autocomplete: 'tel' }),
  champ('email', 'Votre e-mail', 'email', false, { autocomplete: 'email' }),
];
export const NB_QUESTIONS = 6;

/** Libellés courts : récapitulatif, e-mail, messages d'erreur. */
export const COURTS: Record<string, string> = {
  type_travaux: 'Travaux', commune: 'Commune', surface: 'Surface en m²', budget: 'Budget', echeance: 'Échéance',
  message: 'Détails', nom: 'Nom', telephone: 'Téléphone', email: 'E-mail',
};

/** Photo nette de chaque type de travaux (aucune pour « Autre »). */
const PHOTO_PAR_SERVICE: Record<string, string> = {
  'construction-neuve': 'photos/neuf-04.webp',
  renovation: 'photos/recadrages/transformation-03.webp',
  extensions: 'photos/annexe-04.webp',
  'toiture-facade': 'photos/recadrages/transformation-02.webp',
  interieur: 'photos/recadrages/sanitaire-06.webp', // vue d'ensemble de la salle de bain (lisible en vignette)
  exterieur: 'photos/exterieur-04.webp',
};
export const photoService = (id: string): string | null => PHOTO_PAR_SERVICE[id] ?? null;

/** Chemin servi d'une photo (les recadrages passent par l'alias du socle) : comparé par nom de fichier. */
const tousChemins = [...new Set([...(site.realisations ?? []).flatMap((r) => r.photos ?? []), ...Object.keys(site.actifs ?? {})])];
const chemin = (id: string) => tousChemins.find((p) => p.endsWith(`/${id}.webp`)) ?? null;

/** De la question 2 à la question 6, l'encart suit UN chantier réel du type choisi, du début à la fin
 *  (ordre des phases lu dans les sujets d'actifs.json) ; « Autre » n'a pas d'encart. */
const SERIE_PAR_SERVICE: Record<string, string[]> = {
  'construction-neuve': ['neuf-04', 'neuf-07', 'neuf-08', 'neuf-01'], // maison à la baie cintrée : arche coffrée → façade
  renovation: ['transformation-01', 'transformation-02', 'transformation-03'], // la grange : avant, isolation, rénovée
  extensions: ['annexe-07', 'annexe-06', 'annexe-03', 'annexe-04'], // annexe en brique foncée : blocs → volume monté
  'toiture-facade': ['transformation-02', 'transformation-03'], // façade de la grange : isolation → parement
  interieur: ['sanitaire-05', 'sanitaire-08', 'sanitaire-04'], // salle de bain sous toiture
  exterieur: ['exterieur-03', 'exterieur-05', 'exterieur-04'], // abords en pierre bleue : perron en cours → marches
};
export const serieService = (id: string): string[] => (SERIE_PAR_SERVICE[id] ?? []).map(chemin).filter((p): p is string => !!p);
export const ENCARTS = (site.services ?? [])
  .map((s) => ({ choix: s.nom, serie: serieService(s.id).length ? serieService(s.id) : [photoService(s.id)].filter((p): p is string => !!p) }))
  .filter((x) => x.serie.length);

/** Capacité entrepreneuriale enregistrée à la BCE (garanties du dossier) qui correspond au service. */
const CAPACITES: Record<string, string> = {
  'construction-neuve': 'gros œuvre', renovation: 'entreprise générale', extensions: 'gros œuvre',
  'toiture-facade': 'toiture, étanchéité', interieur: 'carrelage, marbre, pierre naturelle',
  exterieur: 'carrelage, marbre, pierre naturelle',
};
export const capacite = (id: string): string | null => {
  const source = site.certifications?.find((c) => /capacit/i.test(c.nom))?.detail?.replace(/\u00A0|\u202F/g, ' ') ?? '';
  const voulue = CAPACITES[id];
  return voulue && source.includes(voulue) ? voulue : null;
};

/** Le service qui répond à la question 1 pour une réalisation. */
const SERVICE_PAR_TYPE: Record<string, string> = { neuf: 'construction-neuve', renovation: 'renovation', extension: 'extensions', interieur: 'interieur' };
export const choixDe = (r: Realisation): string | null => {
  const lies = servicesDe(r);
  const du = lies.find((s) => s.id === SERVICE_PAR_TYPE[r.type ?? '']);
  return (du ?? lies[0])?.nom ?? null;
};

/** La méthode sans la gratuité : elle se dit une seule fois par page, dans la réponse de la FAQ. */
export const sansGratuite = (t: string | null | undefined) => (t ? t.replace(/gratuit,\s*/i, '') : t);

/** La suite d'une demande, dite autrement qu'à l'accueil (page devis). Même ordre que `methode`. */
export const SUITE_DEVIS = ['Vous décrivez, nous conseillons.', 'Le projet chiffré, clair et détaillé.', 'Le fondateur suit chaque étape.'].map((t) => fr(t));

/** Accueil : des ouvrages finis (phase « fini » dans actifs.json, toutes), le premier en grand.
 *  JURY final 3 (F0) : neuf-01 retirée (phase en_cours, abords en terre) ; sanitaire-04 (fini) la remplace. */
const VUES_FINIES: [string, number | null][] = [['annexe-05', null], ['garage-piscine-08', null], ['terrasse-01', null], ['exterieur-04', null], ['sanitaire-04', null]];
const realisationDe = (src: string) => site.realisations?.find((x) => x.photos?.includes(src)) ?? null;
export const VITRINE = VUES_FINIES.flatMap(([id, max]) => {
  const src = chemin(id);
  const r = src ? realisationDe(src) : null;
  return r && src ? [{ r, src, max }] : [];
});
/** Avant / après de la grange : même pignon, même point de vue (vérifié à l'œil). */
const paire = { avant: chemin('transformation-01'), apres: chemin('transformation-03') };
const rPaire = paire.apres ? realisationDe(paire.apres) : null;
export const AVANT_APRES = paire.avant && paire.apres && rPaire ? { r: rPaire, avant: paire.avant, apres: paire.apres } : null;
export const PHOTO_FIN = chemin('terrasse-02');
