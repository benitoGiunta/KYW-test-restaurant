import d from './donnees.json';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p;
export const nb = '\u00a0';

export const gsm = { txt: '+32 497 26 64 83', href: 'tel:+32497266483' };
export const fixe = { txt: '+32 81 40 79 40', href: 'tel:+3281407940' };
export const email = 'j.buy@avocat.be';
export const adresses = [
  { libelle: 'Cabinet principal', rue: 'Rue Henri Lemaître 53', ville: '5000 Namur (Salzinnes)', tel: fixe },
  { libelle: 'Cabinet secondaire', rue: 'Rue de l’Escalier 29', ville: '5000 Beez', tel: gsm },
];
export const reseaux = [
  { nom: 'LinkedIn', href: d.reseaux.linkedin },
  { nom: 'Facebook', href: d.reseaux.facebook },
];
export const blog = d.reseaux.autre;

export const nav = [
  { href: u(), nom: 'Accueil' },
  { href: u('a-propos-de-nous/'), nom: 'À propos' },
  { href: u('matieres-preferentielles/'), nom: 'Matières préférentielles' },
  { href: u('publications/'), nom: 'Publications' },
  { href: u('honoraires/'), nom: 'Honoraires' },
  { href: u('contact/'), nom: 'Contact' },
  { href: u('seminaires/'), nom: 'Séminaires' },
  { href: u('news/'), nom: 'Actualités' },
];

export const matieres = [
  { id: 'contentieux', nom: 'Contentieux fiscal', phrase: `Impôts sur les revenus, TVA, fiscalité communale, etc.`, points: ['Réponse à un avis de rectification', 'Réclamation', 'Conciliation fiscale', 'Recours judiciaire, défense en justice'] },
  { id: 'endettement', nom: 'Endettement fiscal', phrase: 'Lorsque l’impôt ne peut pas être payé.', points: ['Surséance indéfinie au recouvrement de l’impôt', 'Règlement administratif de dettes', 'Demande de remise d’amendes et d’exonération des intérêts de retard'] },
  { id: 'regularisation', nom: 'Régularisation fiscale', phrase: '', points: ['Déclaration libératoire unique (DLU)', 'Assistance dans le rapatriement de fonds étrangers'] },
  { id: 'patrimoine', nom: 'Planification patrimoniale', phrase: 'Préparer la transmission d’un patrimoine ou d’une entreprise.', points: ['Programmation successorale', 'Cession d’entreprises'] },
  { id: 'droits-auteurs', nom: 'Fiscalité des droits d’auteur', phrase: '', points: [] as string[] },
  { id: 'ruling', nom: 'Consultation fiscale', phrase: 'Obtenir une décision avant d’agir.', points: ['Demande de ruling au Service des décisions anticipées (SDA)'] },
  { id: 'demembrements', nom: 'Démembrements de propriété', phrase: 'Droits qui partagent la propriété d’un bien.', points: ['Usufruit, superficie, emphytéose'] },
  { id: 'difficulte', nom: 'Entreprises et personnes en difficulté', phrase: 'Entreprises, indépendants et particuliers en difficulté financière.', points: ['Procédure en réorganisation judiciaire (PRJ)', 'Faillite', 'Médiation de dettes'] },
  { id: 'recouvrement', nom: 'Recouvrement de créances', phrase: 'Récupérer une somme due.', points: ['Mise en demeure', 'Citation'] },
  { id: 'divers', nom: 'Bail, roulage et actionnaires', phrase: 'Les problèmes de bail (commercial notamment), de roulage et les conflits entre actionnaires peuvent aussi être traités par Me Buy.', points: ['Droit du bail', 'Bail commercial', 'Roulage', 'Conflits entre actionnaires'] },
];

export const publications = d.publications
  .map((p) => p.titre.replace(/“([^”]*)”/g, '«\u00a0$1\u00a0»').replace(/\.?\s*$/, '.'))
  .reverse();
export const formation = d.avocats[0].formation;
