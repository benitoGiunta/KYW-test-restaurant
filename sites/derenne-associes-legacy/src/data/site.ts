// Données factuelles : copie de data/avocats/derenne-associes/donnees.json (sources dans le fichier).
import d from './donnees.json';

export const u = (p = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${p.replace(/^\//, '')}`;
/** Typographie française : insécable avant « : ; ! ? € % ». */
export const t = (s: string) => s.replace(/ ([:;!?€%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d)€/g, '$1\u00a0€');

export const nom = d.nom;
export const tel = '081 22 45 74';
export const telHref = 'tel:+3281224574';
export const email = d.emails[0];
export const rue = 'Rue Galliot 15/5';
export const ville = '5000 Namur';
export const itineraire = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rue}, ${ville}`)}`;
export const acces = 'À deux pas de la gare et du nouveau palais de justice.';
export const rdv = 'Consultations uniquement sur rendez-vous';

export const nav = [
  { href: 'domaines-dactivite/', txt: 'Matières' },
  { href: 'equipe/', txt: 'L’équipe' },
  { href: 'informations/mission-de-lavocat/', txt: 'Notre mission' },
  { href: 'informations/honoraires/', txt: 'Honoraires' },
  { href: 'blog/', txt: 'Blog' },
  { href: 'contact/', txt: 'Contact' },
];

// Fiches : matières et titres recopiés personne par personne (donnees.json, avocats[]).
const titreSpec = 'Spécialiste en droit de la responsabilité, assurances et circulation routière';
const fiches: Record<string, { matieres: string[]; libelle?: string }> = {
  Derenne: { matieres: [] },
  // Me Lefèvre : la phrase « également compétent » du cabinet reste dans sa biographie.
  Lefèvre: { matieres: [] },
  Cataldo: { matieres: [] },
  Potelle: { matieres: ['Circulation routière', 'Réparation du dommage', 'Assurances', 'Responsabilité civile', 'Responsabilité, assurances, circulation routière'], libelle: 'Matières préférentielles' },
  Vanhooland: { matieres: ['Responsabilité civile', 'Assurances', 'Réparation du dommage', 'Circulation routière', 'Droit de la jeunesse'], libelle: 'Matières préférentielles' },
  Tooth: { matieres: [] },
  Beine: { matieres: [] },
};

const photo = (p: string) => p.replace('photos/', '').replace(/^\d+-portrait-/, '').replace('.jpg', '');

export const avocats = d.avocats.map((a) => ({
  nom: `${a.prenom} ${a.nom}`,
  famille: a.nom,
  slug: photo(a.photo),
  associe: a.titre === 'Avocat associé',
  titre: a.titre,
  // Barreau : libellé de l’annuaire ; pour Me Derenne, seule la mention datée du cabinet (bio) est reprise.
  barreau: a.barreau,
  spec: a.specialiste ? titreSpec : null,
  bio: a.bio.filter((l) => !l.startsWith('Spécialiste') && !l.startsWith('Parle')).map(t),
  matieres: fiches[a.nom].matieres,
  libelle: fiches[a.nom].libelle,
  langues: a.nom === 'Cataldo' ? 'Français, italien, anglais' : null,
}));

export const secretariat = d.personnel.map((p) => ({ nom: `${p.prenom} ${p.nom}`, titre: p.titre, formation: p.formation.map(t), slug: photo(p.photo) }));

/** Énumération en ligne : minuscule à l’initiale à partir du 2e élément (sigles comme RC conservés). */
export const enumerer = (l: string[]) => l.map((s, i) => (i ? s.replace(/^\p{Lu}(?=\p{Ll})/u, (c) => c.toLowerCase()) : s)).join(', ');

const combine = { L: ['Me David Lefèvre', titreSpec], C: ['Me Andrea Cataldo', titreSpec] };
// Chaque avocat est listé avec le libellé de SA fiche.
const liens: Record<string, string[][]> = {
  assurances: [combine.L, combine.C, ['Me Lydie Potelle', 'Assurances'], ['Me Macha Vanhooland', 'Assurances']],
  responsabilite: [combine.L, combine.C, ['Me Lydie Potelle', 'Responsabilité civile'], ['Me Macha Vanhooland', 'Responsabilité civile']],
  'reparation-du-dommage': [['Me Lydie Potelle', 'Réparation du dommage'], ['Me Macha Vanhooland', 'Réparation du dommage']],
  'contrats-obligations': [],
  'circulation-routiere': [combine.L, combine.C, ['Me Lydie Potelle', 'Circulation routière'], ['Me Macha Vanhooland', 'Circulation routière']],
};

const slugs = ['assurances', 'responsabilite', 'reparation-du-dommage', 'contrats-obligations', 'circulation-routiere'];
// Chapôs des matières : textes du cabinet (donnees.json, matieres[].texte) raccourcis de leurs formules.
const chapos = [
  'Sollicités tant pour le conseil que pour la gestion des litiges, nous accompagnons particuliers, entreprises et professionnels du secteur, de la souscription d’une assurance à la résolution d’un contentieux.',
  'Notre cabinet vous accompagne en cas d’accident, d’erreur, de faute professionnelle ou de responsabilité sans faute, pour anticiper les risques et résoudre les litiges.',
  'Notre cabinet évalue votre dossier et vous accompagne pour faire valoir vos droits.',
  'Nous conseillons et représentons les particuliers, les entrepreneurs et les entreprises pour la gestion de leurs contrats et obligations légales.',
  'Notre équipe accompagne les personnes mises en cause pour une infraction et les victimes d’accidents de la route.',
];
export const matieres = d.matieres.map((m, i) => ({
  slug: slugs[i],
  nom: m.nom,
  texte: t(chapos[i]),
  situations: m.situations.map(t),
  avocats: liens[slugs[i]],
}));

export const publications = d.publications.filter((p) => p.date.length === 4).map((p) => ({ titre: t(p.titre), annee: p.date }));
const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const articles = d.publications
  .filter((p) => p.date.length === 10)
  .map((p) => {
    const [a, m, j] = p.date.split('-').map(Number);
    return { titre: t(p.titre), url: p.url, iso: p.date, date: `${j === 1 ? '1er' : j} ${mois[m - 1]} ${a}` };
  });
