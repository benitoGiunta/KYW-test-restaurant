// La demande « une question à la fois » : questions (dans l'ordre de devis.champs), choix, encart photo par type,
// capacité enregistrée par service. Seul endroit à adapter pour une autre entreprise.
import { site } from './site';
import { fr } from '../lib/fr';
import type { Champ, Realisation } from './types';
import { servicesDe } from './metier';

export const AUTRE = 'Autre';
export const CHOIX = [...(site.services ?? []).map((s) => s.nom), AUTRE];

const champ = (nom: string, libelle: string, type: Champ['type'], obligatoire: boolean, extra: Partial<Champ> = {}): Champ =>
  ({ nom, libelle: fr(libelle), type, obligatoire, ...extra }) as Champ;

/** Les six premières entrées sont les six questions ; les suivantes s'affichent avec le récapitulatif. */
export const CHAMPS: Champ[] = [
  champ('type_travaux', 'Quels travaux ?', 'radio', true, { options: CHOIX }),
  champ('commune', 'Dans quelle commune ?', 'commune', true, { autocomplete: 'address-level2' }),
  champ('surface', 'Quelle surface, en mètres carrés ?', 'nombre', false, { min: 1, aide: fr('Une estimation suffit.') } as Partial<Champ>),
  champ('budget', 'Quel budget envisagez-vous ?', 'texte', false),
  champ('echeance', 'Pour quand ?', 'texte', false),
  champ('message', 'Des plans, des photos, un détail à dire ?', 'message', false, { aide: fr('Plans et photos se joignent à l’e-mail préparé à la fin.') }),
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
  interieur: 'photos/recadrages/sanitaire-04.webp',
  exterieur: 'photos/exterieur-04.webp',
};
export const photoService = (id: string): string | null => PHOTO_PAR_SERVICE[id] ?? null;
export const ENCARTS = (site.services ?? []).map((s) => ({ choix: s.nom, src: photoService(s.id) })).filter((x) => x.src);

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

/** Accueil : une réalisation par type, avec la photo nette retenue pour ce type. */
export const UNE_PAR_TYPE = Object.values(SERVICE_PAR_TYPE).flatMap((id) => {
  const src = photoService(id);
  const r = site.realisations?.find((x) => src && x.photos?.includes(src));
  return r && src ? [{ r, src }] : [];
});
