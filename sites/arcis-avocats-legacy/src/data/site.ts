import d from './donnees.json';

export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, '');
export const tel = (n: string) => 'tel:+32' + n.replace(/\D/g, '').replace(/^0/, '');

export const adresse = { rue: 'Rue du Lombard 21', ville: '5000 Namur' };
export const itineraire = 'https://www.google.com/maps/search/?api=1&query=Rue+du+Lombard+21%2C+5000+Namur';
export const liens = {
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};
export const credit = 'Photographe\u00a0: SophieLex';

export interface Avocate {
  slug: string; nom: string; prenom: string; court: string; tel: string; email: string; bce: string; whatsapp?: string;
  portrait: string; resume: string; specialiste?: string; preferences: string; matieres: string[];
  parcours: string[]; formation: string[];
}

export const avocates: Avocate[] = [
  {
    slug: 'helene-preumont', nom: 'Hélène Preumont', prenom: 'Hélène', court: 'Me Preumont',
    tel: '0472.86.72.04', email: 'h.preumont@avocat.be', bce: '0562.716.893', portrait: 'preumont',
    resume: 'Elle exerce en droit social, en droit des entreprises et de l’insolvabilité, et de manière régulière dans d’autres domaines du droit.',
    specialiste: 'Titre de spécialiste en droit du travail et en droit de la sécurité sociale, attribué par le Conseil de l’Ordre des avocats du barreau de Namur.',
    preferences: 'Droit des biens, droit social, droit de la construction.',
    matieres: d.avocats[0].matieres,
    parcours: [
      'Sa carrière a débuté en octobre 2014, au barreau de Namur, dans un cabinet pratiquant essentiellement le droit social. En 2020, elle a rejoint un cabinet plus généraliste, pour se perfectionner dans d’autres domaines du droit.',
      'En juillet 2023, elle s’associe avec Me Coralie Devies. Le cabinet ARCIS est créé en juillet 2024.',
      'Elle accepte de travailler sous le couvert de l’aide juridique.',
    ],
    formation: d.avocats[0].formation,
  },
  {
    slug: 'coralie-devies', nom: 'Coralie Devies', prenom: 'Coralie', court: 'Me Devies',
    tel: '0494.90.99.25', email: 'c.devies@avocat.be', bce: '0561.792.722', portrait: 'devies', whatsapp: 'https://wa.me/32494909925',
    resume: 'Elle pratique l’ensemble des domaines du droit civil et traite fréquemment des dossiers en droit social, droit des biens, droit de la construction, droit de la famille et de la jeunesse.',
    preferences: 'Droit des biens, droit de la sécurité sociale, droit social, droit de la jeunesse, droit de la famille.',
    matieres: d.avocats[1].matieres,
    parcours: [
      'Me Coralie Devies a intégré le barreau de Namur en 2014, après un master en droit à l’Université Catholique de Louvain obtenu en 2013 avec distinction.',
      'Elle a d’abord travaillé dans un cabinet traitant essentiellement des dossiers en droit social, comme stagiaire puis comme collaboratrice. Elle a ensuite été collaboratrice dans un cabinet pratiquant toutes les matières du droit civil.',
      'En juillet 2023, elle devient l’associée de Me Hélène Preumont. En juillet 2024, elles fondent ensemble ARCIS, un cabinet multidisciplinaire.',
      'Elle accepte de travailler sous le couvert de l’aide juridique.',
    ],
    formation: d.avocats[1].formation,
  },
];

export const groupes = ['Droit social', 'Droit civil', 'Autres'].map((g) => ({
  nom: g === 'Autres' ? 'Autres matières' : g,
  matieres: d.matieres.filter((m) => m.groupe === g).map((m) => ({ nom: m.nom, avocates: avocates.filter((a) => m.avocats.includes(a.nom)) })),
}));

export const valeurs = [
  ['Efficacité', 'Nous nous efforçons de gérer vos dossiers rapidement et de prendre les devants.'],
  ['Écoute', 'Nous prenons le temps de vous écouter afin de cerner vos besoins et de vous conseiller personnellement.'],
  ['Transparence', 'Nous vous tenons informés à chaque étape de l’avancement de votre dossier.'],
  ['Équité', 'Nous traitons chaque dossier avec le même engagement.'],
  ['Pluridisciplinarité', 'Nos compétences variées couvrent différents domaines du droit.'],
  ['Disponibilité', 'Nous nous rendons disponibles pour nos clients et leurs demandes.'],
];

// Typographie française : pas de ponctuation haute ni de guillemet seul en début de ligne.
const insecables = (t: string) => t.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

export const publications = (role: string) => {
  const l = d.publications.filter((p) => p.role === role);
  return [...new Set(l.map((p) => p.date))].sort().reverse().map((an) => ({ an, titres: l.filter((p) => p.date === an).map((p) => insecables(p.titre)) }));
};
