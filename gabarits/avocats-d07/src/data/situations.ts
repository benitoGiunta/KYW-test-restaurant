// La roue : une entrée par situation publiée (site.matieres[].situations) et les textes d'interface du gabarit.
// Pour un autre cabinet : remplacer les lignes de `table` (slug, matière, rang de la situation, question de la FAQ, sous-matière).
import { site, type Matiere, type QR } from './site';

export type Ton = 'paille' | 'ciel' | 'menthe';
export const tons: Record<string, Ton> = {
  circulation: 'paille', penal: 'paille', entreprises: 'paille',
  'dommage-corporel': 'ciel', 'responsabilite-medicale': 'ciel', assurances: 'ciel',
  construction: 'menthe', 'bail-voisinage': 'menthe', famille: 'menthe',
};

// [slug, matière, rang de la situation, rang de la question dans la FAQ (null : aucune qui réponde), sous-matière]
const table: [string, string, number, number | null, number | null][] = [
  ['tribunal-de-police', 'circulation', 0, 0, null],
  ['accident-de-la-circulation', 'circulation', 1, 2, null],
  ['reparation-apres-un-accident', 'dommage-corporel', 0, 0, null],
  ['dommages-corporels', 'dommage-corporel', 1, 2, null],
  ['erreur-medicale', 'responsabilite-medicale', 0, 0, null],
  ['professionnel-de-sante', 'responsabilite-medicale', 1, 2, null],
  ['assurance-incendie', 'assurances', 0, 0, null],
  ['assurance-professionnelle', 'assurances', 1, 1, null],
  ['faute-professionnelle', 'assurances', 2, 2, null],
  ['responsabilite-des-parents', 'assurances', 3, 4, null],
  ['travaux-qui-tournent-mal', 'construction', 0, 3, null],
  ['bail-et-loyers', 'bail-voisinage', 0, 2, 0],
  ['conflit-de-voisinage', 'bail-voisinage', 1, null, 1],
  ['degats-de-gibier', 'bail-voisinage', 2, null, 2],
  ['separation', 'famille', 0, 1, 0],
  ['heritage', 'famille', 1, null, 1],
  ['juge-de-la-jeunesse', 'famille', 2, null, 2],
  ['tribunal-correctionnel', 'penal', 0, 2, 0],
  ['detention-preventive', 'penal', 1, null, 1],
  ['cour-d-assises', 'penal', 2, 3, 2],
  ['infractions-financieres', 'penal', 3, null, 3],
  ['factures-impayees', 'entreprises', 0, 1, 0],
  ['contrats-et-conditions', 'entreprises', 1, null, 1],
];

const typo = (t: string) => t.replace(/'/g, '’').replace('été Victime d’un Accident', 'été victime d’un accident').replace('Réparation des Dommages', 'réparation des dommages').replace(/\s+\?/g, ' ?');

export interface Situation {
  slug: string; texte: string; ton: Ton; matiere: Matiere; qr: QR | null;
  detail: { titre: string; resume: string | null } | null;
}
// Un aplat par situation, en rotation (ciel, paille, menthe) : chaque cran tourné change la couleur (revue de collection).
const rotation: Ton[] = ['ciel', 'paille', 'menthe'];
export const situations: Situation[] = table.map(([slug, id, rang, faq, sous], i) => {
  const matiere = site.matieres.find((m) => m.id === id)!;
  const sm = sous === null ? null : matiere.sous_matieres?.[sous] ?? null;
  return {
    slug, texte: typo(matiere.situations[rang]), ton: rotation[i % 3], matiere,
    qr: faq === null ? null : { q: typo(matiere.faq[faq].q), r: matiere.faq[faq].r },
    detail: sm ? { titre: sm.titre, resume: sm.resume } : null,
  };
});

export const avocatsDe = (m: Matiere) => m.avocats.map((id) => site.avocats.find((a) => a.id === id)!).filter(Boolean);
export const assistante = site.equipe_administrative[0];
/** Conseil de la carte « à garder en tête » : la mention pro justitia ne vaut que pour le pénal et le roulage. */
export const rappelPour = (id?: string) => (id === 'penal' || id === 'circulation' ? textes.rappelPenal : textes.rappel);
/** Statut affiché : accordé (les biographies disent « Collaboratrice ») et rédigé. */
const feminin = (a: { parcours: string | null; presentation: string | null }) => /\b(Collaboratrice|Avocate|associée)\b/.test(`${a.parcours ?? ''} ${a.presentation ?? ''}`);
export function statut(a: { role: string; parcours: string | null; presentation: string | null; nom: string }) {
  const f = feminin(a) || ['Marie-Luce', 'Emmanuelle', 'Perrine', 'Inès'].includes(a.nom.split(' ')[0]);
  if (a.role === 'associé') return f ? 'Avocate associée' : 'Avocat associé';
  if (a.role === 'collaborateur') return f ? 'Avocate collaboratrice' : 'Avocat collaborateur';
  return a.role.charAt(0).toUpperCase() + a.role.slice(1);
}

export const textes = {
  question: 'Qu’est-ce qui vous arrive ?',
  consigne: 'Tournez la roue jusqu’à votre situation.',
  rdv: 'Prendre rendez-vous',
  appeler: 'Appeler le cabinet',
  rappel: 'Notez la date à laquelle vous avez reçu un courrier, une convocation ou un acte, et parlez-en au cabinet.',
  rappelPenal: 'Notez la date de l’acte reçu (citation, pro justitia, convocation) et parlez-en au cabinet : certains délais sont courts.',
  cabinetSeul: 'Le cabinet vous indique l’avocat à l’ouverture de votre demande.',
  aide: {
    assurance: 'Protection juridique',
    juridique: 'Aide juridique',
    juridiqueTexte: 'En Belgique, une aide juridique existe selon les revenus et la situation du ménage. Le cabinet n’indique pas s’il intervient à ce titre : posez-lui la question avant de commencer.',
    mention: 'Information générale',
  },
  vide: 'Cette situation n’existe pas encore',
};

/** Les résumés du site annoncent parfois une liste absente (« … compétent pour : ») : on retire cette fin. */
export function phrase(t: string | null | undefined) {
  const x = (t ?? '').trim();
  if (!x.endsWith(':')) return x;
  const fin = x.lastIndexOf('. ');
  return fin > 0 ? x.slice(0, fin + 1) : x.replace(/\s*:$/, '.');
}
