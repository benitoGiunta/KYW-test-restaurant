// Matière des pages intérieures (phase 2b) : uniquement des données du dossier, rangées par service.
// - capacités : la liste BCE de `garanties` (site.certifications), filtrée par mots du service ;
// - questions : FAQ générale et matière d'exemples.json (usage faq, conseil, methode), deux au plus par service ;
// - déroulé : trois étapes propres à chaque service, dans l'ordre de `methode`, tirées des inclus et du dossier.
import { site } from './site';
import { fr } from '../lib/fr';
import type { Etape, QR } from './types';

const client = import.meta.glob<any>('./client/exemples.json', { eager: true, import: 'default' });
const exemples: { id: string; matiere: string }[] = client['./client/exemples.json'] ?? [];
const matiere = (id: string): string | null => exemples.find((x) => x.id === id)?.matiere ?? null;
const faqGenerale = (debut: string): string | null => site.faq?.find((x) => x.q.startsWith(debut))?.r ?? null;

/** Capacités entrepreneuriales enregistrées, une par entrée (« gros œuvre », « toiture, étanchéité »…). */
const capacitesBce: string[] = (() => {
  const c = site.certifications?.find((x) => /capacit/i.test(x.nom));
  const liste = c?.detail?.split(/\s:\s|\u00A0:\s/)[1];
  return liste ? liste.split(/\s;\s|\u00A0;\s/).map((t) => t.trim()) : [];
})();
const MOTS_CAPACITE: Record<string, RegExp> = {
  'construction-neuve': /^gros œuvre/,
  renovation: /^(gros œuvre|entreprise générale)/,
  extensions: /^(gros œuvre|menuiserie et vitrerie)/,
  'toiture-facade': /^toiture/,
  interieur: /^(plafonnage|carrelage|installation)/,
  exterieur: /^(carrelage|gros œuvre)/,
};
export const capacites = (id: string): string[] => capacitesBce.filter((t) => MOTS_CAPACITE[id]?.test(t));
export const anneeCapacites = (() => {
  const c = site.certifications?.find((x) => /capacit/i.test(x.nom));
  return c?.detail?.match(/(\d{4})/)?.[1] ?? null;
})();

const Q = {
  suivi: () => ({ q: fr('Qui suit le chantier ?'), r: faqGenerale('Qui suit') }),
  tva: () => ({ q: fr('Que noter avant de rénover ?'), r: matiere('tva-renovation') }),
  habiter: () => ({ q: fr('Peut-on rester chez soi pendant les travaux ?'), r: matiere('vivre-pendant-les-travaux') }),
  permis: () => ({ q: fr('Faut-il un permis ?'), r: matiere('preparation-chantier') }),
  demande: () => ({ q: fr('Que préparer avant de demander un devis ?'), r: matiere('preparer-sa-demande') }),
  fin: () => ({ q: fr('Que vérifier à la fin des travaux ?'), r: matiere('fin-de-chantier') }),
};
const QUESTIONS: Record<string, (keyof typeof Q)[]> = {
  // Jury final 2 : la matière « permis » parle des pièces à garder utilisables (rénovation, extension) et celle
  // de « rester chez soi » d'une annexe : ni l'une ni l'autre sur le neuf, l'intérieur ou les abords.
  'construction-neuve': ['demande', 'suivi'],
  renovation: ['tva', 'habiter'],
  extensions: ['habiter', 'permis'],
  'toiture-facade': ['tva', 'demande'],
  interieur: ['demande', 'fin'],
  exterieur: ['demande', 'fin'],
};
/** Deux questions au plus, propres au service, réponses tirées du dossier (sans réponse, la question tombe). */
export const questions = (id: string): QR[] =>
  (QUESTIONS[id] ?? []).map((k) => Q[k]()).filter((x): x is QR => Boolean(x.r)).map((x) => ({ q: x.q, r: fr(x.r) }));

/** Conseils d'une fiche de réalisation, selon son service (même matière, autre forme que la page service). */
const CONSEILS: Record<string, (keyof typeof Q)[]> = {
  'construction-neuve': ['demande', 'fin'],
  renovation: ['tva', 'permis'],
  extensions: ['habiter', 'permis'],
  'toiture-facade': ['tva', 'demande'],
  interieur: ['demande', 'fin'],
  exterieur: ['demande', 'fin'],
};
export const conseils = (id: string | null | undefined): QR[] =>
  (id ? CONSEILS[id] ?? [] : []).map((k) => Q[k]()).filter((x): x is QR => Boolean(x.r)).map((x) => ({ q: x.q, r: fr(x.r) }));

/** Déroulé propre à chaque service (revue de collection, F1 contenu) : trois étapes dans l'ordre de `methode`
 * (échange, devis, chantier), écrites depuis `services.inclus`, `equipe`, `methode` et la matière d'exemples.json
 * que la FAQ de la même page ne reprend pas ; aucun délai, aucune visite ni démarche non confirmée. Une phrase par étape. */
const ETAPES_SERVICE: Record<string, [string, string][]> = {
  'construction-neuve': [
    ['Le terrain et vos plans', 'Dites-nous où vous voulez bâtir et rassemblez les plans s’il y en a, quelques photos du terrain et vos priorités.'],
    ['Le devis, du terrassement à l’ossature', 'Terrassement, égouttage, dalle en béton, maçonnerie ou ossature bois : le devis détaille chaque poste, d’autant plus finement que la demande est précise.'],
    ['Le gros œuvre, suivi sur place', 'Du nivellement à la maçonnerie en blocs, briques ou pierre bleue, Eric Depasse contrôle et valide le travail étape après étape.'],
  ],
  renovation: [
    ['Le bâtiment tel qu’il est', 'Grange, maison ancienne ou mur à ouvrir : décrivez ce que vous voulez changer et joignez quelques photos de l’existant.'],
    ['Connaître les murs avant de chiffrer', 'Avant de chiffrer, il faut connaître le bâtiment : l’état des murs, l’accès au chantier, ce qui se trouve derrière un doublage.'],
    ['Baies et transformations, étape par étape', 'Eric Depasse est présent chaque jour sur le chantier : l’ouverture d’une baie ou la transformation d’un volume est contrôlée et validée étape après étape.'],
  ],
  extensions: [
    ['L’annexe ou le garage que vous imaginez', 'Précisez l’emplacement prévu, l’usage et vos priorités, avec les plans s’il y en a et quelques photos de l’existant.'],
    ['Un devis clair pour le nouveau volume', 'Vous recevez un devis clair, détaillé poste par poste, d’autant plus précis que votre demande l’est.'],
    ['Une équipe sur le chantier', 'Eric Depasse suit chaque jour le chantier de l’annexe ou du garage, avec deux ouvriers qualifiés et un apprenti.'],
  ],
  'toiture-facade': [
    ['La toiture ou la façade concernée', 'Toiture plate, isolation ou bardage : dites-nous ce qui doit changer et joignez quelques photos du toit ou de la façade.'],
    ['Un devis par matière', 'Couverture EPDM, isolant, bardage bois ou Eternit : chaque poste a sa ligne dans un devis clair et détaillé.'],
    ['La pose suivie sur place', 'De la couverture au bardage, Eric Depasse est sur le chantier chaque jour et valide le travail étape après étape.'],
  ],
  interieur: [
    ['La pièce et vos priorités', 'Salle de bain, grenier, cloisons ou carrelage : rassemblez quelques photos de la pièce, les plans s’il y en a et vos priorités.'],
    ['Le devis des finitions', 'Carrelage, cloisons et faux plafonds, isolation des murs et des sols, sanitaires ou escalier en béton : le devis détaille chaque poste.'],
    ['Des pièces qui restent utilisables', 'Avant l’ouverture du chantier, mieux vaut avoir arrêté l’ordre des travaux et les pièces qui doivent rester utilisables.'],
  ],
  exterieur: [
    ['Les abords tels qu’ils sont', 'Terrasse, allée ou abords de piscine : décrivez la surface à aménager et joignez quelques photos des lieux.'],
    ['Un devis par ouvrage', 'Pavage ou dallage, terrasse en pierre, klinkers ou bois, murets en gabion, carport : le devis donne une ligne à chaque ouvrage.'],
    ['Posé sous le regard du fondateur', 'Pavés, dalles et murets sont posés sous le regard d’Eric Depasse, présent chaque jour sur le chantier.'],
  ],
};
export const etapesPage = (id: string): Etape[] | null => {
  const e = ETAPES_SERVICE[id];
  return site.methode && e ? e.map(([titre, texte]) => ({ titre: fr(titre), texte: fr(texte), duree: null })) : null;
};
export const finDeChantier = (): string | null => (matiere('fin-de-chantier') ? fr(matiere('fin-de-chantier')!) : null);

/** Appel décliné par service (question au visiteur, aucun fait). */
export const RELANCE_SERVICE: Record<string, string> = {
  'construction-neuve': 'Un terrain, une maison ou un garage à bâtir ? Dites-nous où et ce que vous imaginez.',
  renovation: 'Une grange, une maison ancienne, une baie à ouvrir ? Décrivez le bâtiment et ce qui doit changer.',
  extensions: 'Une annexe ou un garage contre la maison ? Dites-nous la façade concernée et l’usage prévu.',
  'toiture-facade': 'Une toiture plate à refaire, une façade à isoler ou à barder ? Dites-nous laquelle.',
  interieur: 'Une salle de bain, un grenier, des cloisons ? Dites-nous la pièce et ce que vous voulez y faire.',
  exterieur: 'Une terrasse, une allée, des abords de piscine ? Dites-nous la surface et les matières qui vous plaisent.',
};

/** Titre du déroulé, dit pour le chantier du service (la méthode reste celle du dossier). */
export const TITRE_DEROULE: Record<string, string> = {
  'construction-neuve': 'Votre construction, de la demande au gros œuvre fini',
  renovation: 'Votre rénovation, du premier échange au dernier tour',
  extensions: 'Votre annexe, de la demande à la fin du chantier',
  'toiture-facade': 'Votre toiture ou votre façade, étape par étape',
  interieur: 'Votre pièce, de la demande aux finitions',
  exterieur: 'Vos abords, du premier échange aux finitions',
};
