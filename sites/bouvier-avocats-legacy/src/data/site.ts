// Cabinet Bouvier : faits tirés de data/avocats/bouvier-avocats (donnees.json, site-actuel/textes).
export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p;

export const cabinet = {
  nom: 'Cabinet d’avocats Bouvier',
  societe: 'BOUVIER SRL',
  bce: '0740.852.544',
  rue: 'Avenue Reine Elisabeth 40',
  ville: '5000 Namur (Beez)',
  tel: '081 25 01 00',
  telHref: 'tel:+3281250100',
  email: 'info@bouvier.be',
  horaires: 'Du lundi au vendredi, de 7 h 30 à 18 h 30',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Avenue+Reine+Elisabeth+40%2C+5000+Namur',
};

export const adresses = [
  { an: '1967', lieu: 'Rue Borgnet, Namur', fait: 'Christian Bouvier fonde le cabinet.' },
  { an: '1986', lieu: 'Rue des Tanneries 13', fait: 'Le cabinet déménage.' },
  { an: '2008', lieu: 'Avenue Reine Elisabeth 40, Beez', fait: 'Le cabinet s’agrandit et s’installe à Beez.' },
];

export type Avocat = {
  slug: string; prenom: string; nom: string; e?: boolean; titre: string; barreau?: string; serment: string;
  matieres: string[]; mandats?: string[]; formation: string[]; aide?: boolean; citation?: string; ratio: number;
};

export const avocats: Avocat[] = [
  { slug: 'thibault-bouvier', prenom: 'Thibault', nom: 'Bouvier', titre: 'Associé', barreau: 'Barreau de Namur-Dinant', serment: '14 janvier 1992', ratio: 1067,
    matieres: ['Droit fiscal', 'Régularisations fiscales', 'Droit immobilier', 'Droit patrimonial', 'Planification successorale', 'Droit des sociétés', 'Droit commercial', 'Droit des affaires', 'Faillites et liquidations'],
    mandats: ['Curateur', 'Administrateur de biens'],
    formation: ['1986-1988 : candidature en droit, Université de Namur', '1988-1991 : licence en droit, UCLouvain', '1991-1992 : licence de spécialisation en droit économique, UCLouvain', '1992-1993 : licence de spécialisation en droit fiscal, ULB'] },
  { slug: 'geoffroy-bouvier', prenom: 'Geoffroy', nom: 'Bouvier', titre: 'Associé', barreau: 'Barreau de Namur-Dinant', serment: 'septembre 1993', ratio: 1067,
    matieres: ['Droit des assurances', 'Droit commercial', 'Droit familial', 'Droit pénal'],
    mandats: ['Curateur'],
    formation: ['1987-1989 : candidature en droit, Université de Namur', '1989-1992 : licence en droit, UCLouvain', '1992-1993 : licence de spécialisation en droit économique et des assurances, ULB'] },
  { slug: 'justine-bouvier', prenom: 'Justine', nom: 'Bouvier', e: true, titre: 'Associée', barreau: 'Barreau de Namur-Dinant', serment: '24 septembre 2021', ratio: 1072, aide: true,
    citation: 'Victor Hugo disait : « Si vous avez la force, il nous reste le droit ».',
    matieres: ['Droit commercial', 'Droit des biens', 'Droit pénal', 'Droit immobilier', 'Droit familial', 'Droit de la circulation routière', 'Droit des malades mentaux'],
    formation: ['2015-2018 : bachelier en droit, Université de Namur', '2018-2020 : master en droit de l’entreprise, UCLouvain', '2020-2021 : LL.M. in International Business Law, ULB', 'Membre de la Conférence du Jeune Barreau depuis 2022'] },
  { slug: 'henri-lesne', prenom: 'Henri', nom: 'Lesne', titre: 'Collaborateur', barreau: 'Barreau de Namur-Dinant', serment: '', ratio: 822, aide: true,
    matieres: ['Droit des assurances', 'Droit de la responsabilité civile et des contrats', 'Droit de la santé et du dommage corporel', 'Droit social', 'Droit du travail', 'Droit de la circulation', 'Droit du bail'],
    formation: ['Bachelier en droit, Université de Namur', 'Master en droit, UCLouvain, finalité justice civile et pénale, options droit de la santé et droit des assurances', '2018 : Moot Court avec l’Université de Namur, concours de plaidoiries sur un procès fictif devant la Cour constitutionnelle', '2021 : entrée au Barreau de Namur'] },
  { slug: 'lise-roiseux', prenom: 'Lise', nom: 'Roiseux', e: true, titre: 'Collaboratrice', serment: '28 avril 2023', ratio: 851,
    citation: '« L’avocat est celui qui écoute avec empathie, parle avec conviction et agit avec courage pour défendre ce qui est juste. »',
    matieres: ['Droit de la famille', 'Droit de la jeunesse', 'Droit du bail', 'Droit des assurances', 'Droit de la circulation routière'],
    formation: ['2017-2021 : bachelier en droit, Université Saint-Louis Bruxelles, option interdisciplinaire', '2020-2022 : master en droit, finalité justice civile et pénale, UCLouvain, option droit de la famille et droit des assurances'] },
  { slug: 'claire-guillaume', prenom: 'Claire', nom: 'Guillaume', e: true, titre: 'Collaboratrice', barreau: 'Barreau de Namur-Dinant', serment: '25 octobre 2024', ratio: 930, aide: true,
    matieres: ['Droit commercial', 'Droit pénal', 'Droit des biens', 'Droit familial', 'Droit de la circulation routière', 'Droit de la responsabilité civile', 'Droit des assurances', 'Droit des malades mentaux', 'Droit de la propriété intellectuelle', 'Droit du numérique'],
    formation: ['2017-2021 : bachelier en droit, Université de Namur', '2021-2023 : master en droit, finalité civile et pénale, ULB', '2023-2024 : master complémentaire en IP/IT, Université Paris 1 Panthéon-Sorbonne'] },
];

export const nomComplet = (a: Avocat) => `${a.prenom} ${a.nom}`;
export const metier = (a: Avocat) => (a.barreau ? `${a.e ? 'Avocate' : 'Avocat'}, ${a.barreau}` : a.e ? 'Avocate' : 'Avocat');
export const slugify = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Matières : libellés exacts des fiches ; les listes d'avocats sont dérivées des fiches.
const listes: [string, string[], string[]?][] = [
  ['Droit fiscal', []],
  ['Régularisations fiscales', ['Préparation et dépôt de déclarations rectificatives', 'Négociation de modalités de paiement des impôts dus', 'Représentation des contribuables devant l’administration fiscale en cas de litige']],
  ['Droit immobilier', ['Rédaction et négociation de contrats de vente ou de baux', 'Litiges entre propriétaires et locataires', 'Assistance dans les procédures de succession immobilière']],
  ['Droit patrimonial', ['Rédaction de testaments', 'Mise en place de donations']],
  ['Planification successorale', ['Rédaction de testaments', 'Résolution de problèmes liés à la succession']],
  ['Droit des biens', ['Contrats de vente', 'Litiges de voisinage']],
  ['Droit du bail', []],
  ['Droit commercial', ['Rédaction et négociation de contrats commerciaux', 'Litiges commerciaux']],
  ['Droit des affaires', ['Négociation et rédaction de contrats commerciaux', 'Structuration de transactions financières', 'Litiges commerciaux']],
  ['Droit des sociétés', ['Rédaction et négociation des statuts', 'Opérations de fusion-acquisition', 'Conflits entre actionnaires', 'Gouvernance d’entreprise']],
  ['Faillites et liquidations', ['Procédures de faillite', 'Accords de règlement avec les créanciers', 'Vente d’actifs et liquidation des dettes']],
  ['Droit de la propriété intellectuelle', []],
  ['Droit du numérique', []],
  ['Droit familial', ['Contrats de mariage', 'Divorce à l’amiable', 'Garde d’enfants', 'Médiation familiale'], ['Droit familial', 'Droit de la famille']],
  ['Droit de la jeunesse', []],
  ['Droit des malades mentaux', []],
  ['Droit pénal', ['Défense devant les tribunaux', 'Garde à vue et auditions', 'Demande de remise en liberté']],
  ['Droit des assurances', ['Interprétation des polices d’assurance', 'Litiges avec les assureurs', 'Refus de couverture ou de sinistre']],
  ['Droit de la circulation', [], ['Droit de la circulation routière', 'Droit de la circulation']],
  ['Droit de la responsabilité civile', [], ['Droit de la responsabilité civile', 'Droit de la responsabilité civile et des contrats']],
  ['Droit de la santé et du dommage corporel', []],
  ['Droit social', []],
  ['Droit du travail', ['Rédaction et négociation de contrats de travail', 'Conflits entre employeurs et employés', 'Licenciement abusif ou discrimination au travail']],
];
// « Droit du travail » (Henri Lesne) : fiche annuaire AVOCATS.BE.

// Deux libellés voisins partagent une rubrique, chaque nom restant sous le libellé de sa fiche.
export const matieres = listes.map(([nom, situations, libelles = [nom]]) => ({
  nom, id: slugify(nom), situations, libelles,
  groupes: libelles.map((libelle) => ({ libelle, avocats: avocats.filter((a) => a.matieres.includes(libelle)) })),
}));
export const ancre = (libelle: string) => matieres.find((m) => m.libelles.includes(libelle))!.id;
