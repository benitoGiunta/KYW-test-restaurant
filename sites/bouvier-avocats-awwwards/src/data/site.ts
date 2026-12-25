// Source unique : data/avocats/bouvier-avocats/donnees.json et dossier.md (site https://www.bouvier.be et annuaire AVOCATS.BE).

export const cabinet = {
  nom: 'Cabinet d’avocats Bouvier', // donnees.nom
  societe: 'BOUVIER SRL', // donnees.identite.titulaire_du_site
  bce: '0740.852.544', // donnees.mentions.bce (BCE)
  rue: 'Avenue Reine Elisabeth 40', // donnees.adresses
  cp: '5000',
  localite: 'Namur (Beez)',
  tel: '081 25 01 00', // donnees.telephones
  telHref: 'tel:+3281250100',
  email: 'info@bouvier.be', // donnees.emails
  horaires: 'Du lundi au vendredi, de 7\u00a0h\u00a030 à 18\u00a0h\u00a030', // donnees.horaires
  site: 'https://www.bouvier.be',
  plan: 'https://www.google.com/maps/search/?api=1&query=Avenue+Reine+Elisabeth+40%2C+5000+Namur',
};

// donnees.histoire (https://www.bouvier.be/le-cabinet)
export const adresses = [
  { annee: '1967', rue: 'rue Borgnet', numero: '', ville: 'Namur', fait: 'Christian Bouvier fonde le cabinet.' },
  { annee: '1986', rue: 'rue des Tanneries', numero: '13', ville: 'Namur', fait: 'Le cabinet déménage.' },
  { annee: '2008', rue: 'avenue Reine Elisabeth', numero: '40', ville: 'Beez', fait: 'Le cabinet s’agrandit et s’installe à Beez.' },
];

export type Avocat = {
  id: string; prenom: string; nom: string; titre: 'Associé' | 'Associée' | 'Collaborateur' | 'Collaboratrice';
  barreau: string | null; serment: string; matieres: string[]; mandats?: string[]; langues: string[]; formation: string[];
};

// donnees.avocats : libellés de matières recopiés de chaque fiche, sans regroupement.
export const avocats: Avocat[] = [
  {
    id: 'thibault', prenom: 'Thibault', nom: 'Bouvier', titre: 'Associé', barreau: 'Barreau de Namur-Dinant',
    serment: 'Serment prêté le 14 janvier 1992',
    matieres: ['Droit fiscal', 'Régularisations fiscales', 'Droit immobilier', 'Droit patrimonial', 'Planification successorale', 'Droit des sociétés', 'Droit commercial', 'Droit des affaires', 'Faillites et liquidations'],
    mandats: ['Curateur', 'Administrateur de biens'], // nature (mandat ou matière) a_verifier
    langues: ['Français'],
    formation: ['Candidature en droit, Université de Namur (1986-1988)', 'Licence en droit, UCLouvain (1988-1991)', 'Licence de spécialisation en droit économique, UCLouvain (1991-1992)', 'Licence de spécialisation en droit fiscal, ULB (1992-1993)'],
  },
  {
    id: 'geoffroy', prenom: 'Geoffroy', nom: 'Bouvier', titre: 'Associé', barreau: 'Barreau de Namur-Dinant',
    serment: 'Serment prêté en septembre 1993',
    matieres: ['Droit des assurances', 'Droit commercial', 'Droit familial', 'Droit pénal'],
    mandats: ['Curateur'],
    langues: ['Français'],
    formation: ['Candidature en droit, Université de Namur (1987-1989)', 'Licence en droit, UCLouvain (1989-1992)', 'Licence de spécialisation en droit économique et des assurances, ULB (1992-1993)'],
  },
  {
    id: 'justine', prenom: 'Justine', nom: 'Bouvier', titre: 'Associée', barreau: 'Barreau de Namur-Dinant',
    serment: 'Serment prêté le 24 septembre 2021',
    matieres: ['Droit commercial', 'Droit des biens', 'Droit pénal', 'Droit immobilier', 'Droit familial', 'Droit de la circulation routière', 'Droit des malades mentaux'],
    langues: ['Français'],
    formation: ['Bachelier en droit, Université de Namur (2015-2018)', 'Master en droit de l’entreprise, UCLouvain (2018-2020)', 'LL.M. in International Business Law, ULB (2020-2021)', 'Membre de la Conférence du Jeune Barreau depuis 2022'],
  },
  {
    id: 'henri', prenom: 'Henri', nom: 'Lesne', titre: 'Collaborateur', barreau: 'Barreau de Namur-Dinant', // statut a_verifier
    serment: 'Au barreau de Namur depuis 2021',
    matieres: ['Droit des assurances', 'Droit de la responsabilité civile et des contrats', 'Droit de la santé et du dommage corporel', 'Droit social', 'Droit de la circulation', 'Droit du bail', 'Droit du travail' /* fiche annuaire */],
    langues: ['Français'],
    formation: ['Bachelier en droit, Université de Namur', 'Master en droit, UCLouvain (justice civile et pénale, options droit de la santé et droit des assurances)'],
  },
  {
    id: 'lise', prenom: 'Lise', nom: 'Roiseux', titre: 'Collaboratrice', barreau: null, // absente de l'annuaire
    serment: 'Serment prêté le 28 avril 2023',
    matieres: ['Droit de la famille', 'Droit de la jeunesse', 'Droit du bail', 'Droit des assurances', 'Droit de la circulation routière'],
    langues: [],
    formation: ['Bachelier en droit, Université Saint-Louis Bruxelles (2017-2021)', 'Master en droit, justice civile et pénale, UCLouvain, option droit de la famille et droit des assurances (2020-2022)'],
  },
  {
    id: 'claire', prenom: 'Claire', nom: 'Guillaume', titre: 'Collaboratrice', barreau: 'Barreau de Namur-Dinant',
    serment: 'Serment prêté le 25 octobre 2024',
    matieres: ['Droit commercial', 'Droit pénal', 'Droit des biens', 'Droit familial', 'Droit de la circulation routière', 'Droit de la responsabilité civile', 'Droit des assurances', 'Droit des malades mentaux', 'Droit de la propriété intellectuelle', 'Droit du numérique'],
    langues: ['Français'],
    formation: ['Bachelier en droit, Université de Namur (2017-2021)', 'Master en droit, justice civile et pénale, ULB (2021-2023)', 'Master complémentaire en IP/IT, Université Paris 1 Panthéon-Sorbonne (2023-2024)'],
  },
];

// Matières : avocats calculés depuis les fiches ci-dessus (libellé identique, sauf « Droit familial »), jamais d'attribution composée.
// Situations : listes « Cela peut inclure » de https://www.bouvier.be/domaines-expertise (« garde à vue » et
// « médiation familiale » non reprises : terme étranger au droit belge, aucun médiateur agréé prouvé).
const situationsDe: [string, string[]][] = [
  ['Droit familial', ['Contrats de mariage', 'Divorce à l’amiable', 'Garde d’enfants']],
  ['Droit de la jeunesse', []],
  ['Droit pénal', ['Défense devant les tribunaux', 'Demande de remise en liberté']],
  ['Droit de la circulation routière', []],
  ['Droit de la circulation', []],
  ['Droit des assurances', ['Interprétation des polices d’assurance', 'Litiges avec les assureurs', 'Refus de couverture ou de sinistre']],
  ['Droit de la responsabilité civile', []],
  ['Droit de la responsabilité civile et des contrats', []],
  ['Droit de la santé et du dommage corporel', []],
  ['Droit du travail', ['Rédaction et négociation de contrats de travail', 'Conflits entre employeurs et employés', 'Licenciement abusif ou discrimination au travail']],
  ['Droit social', []],
  ['Droit du bail', []],
  ['Droit immobilier', ['Rédaction et négociation de contrats de vente ou de baux', 'Litiges entre propriétaires et locataires', 'Assistance dans les procédures de succession immobilière']],
  ['Droit des biens', ['Contrats de vente', 'Litiges de voisinage']],
  ['Droit patrimonial', ['Rédaction de testaments', 'Mise en place de donations']],
  ['Planification successorale', ['Rédaction de testaments', 'Résolution de problèmes liés à la succession']],
  ['Droit fiscal', []],
  ['Régularisations fiscales', ['Préparation et dépôt de déclarations rectificatives', 'Négociation de modalités de paiement des impôts dus', 'Représentation des contribuables devant l’administration fiscale en cas de litige']],
  ['Droit commercial', ['Rédaction et négociation de contrats commerciaux', 'Litiges commerciaux']],
  ['Droit des affaires', ['Négociation et rédaction de contrats commerciaux', 'Structuration de transactions financières', 'Litiges commerciaux']],
  ['Droit des sociétés', ['Rédaction et négociation des statuts', 'Opérations de fusion-acquisition', 'Conflits entre actionnaires', 'Gouvernance d’entreprise']],
  ['Faillites et liquidations', ['Procédures de faillite', 'Accords de règlement avec les créanciers', 'Vente d’actifs et liquidation des dettes']],
  ['Droit des malades mentaux', []],
  ['Droit de la propriété intellectuelle', []],
  ['Droit du numérique', []],
];

export const slugify = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const matieres = situationsDe.map(([nom, situations]) => ({
  nom, situations, id: slugify(nom),
  // La page des domaines nomme Lise Roiseux sous « Droit familial » ; sa fiche dit « Droit de la famille » (gardé sur la fiche).
  avocats: avocats.filter((a) => a.matieres.includes(nom) || (nom === 'Droit familial' && a.matieres.includes('Droit de la famille'))),
}));

// donnees.honoraires (https://www.bouvier.be/frais-et-honoraires). Aucun montant publié.
export const honoraires = {
  methode: ['Les honoraires rémunèrent le travail intellectuel de l’avocat.', 'Le cabinet travaille sur base d’un tarif horaire. Ce dernier vous est précisé lors de la rencontre.'],
  reglement: 'Les frais et honoraires se règlent régulièrement par le biais de provisions ou d’états intermédiaires et à la clôture du dossier.',
  prestations: ['Correspondance usuelle', 'Consultations et avis', 'Actes de procédure', 'Conventions', 'Conclusions', 'Réunions utiles à l’avancement du dossier', 'Recherches juridiques si besoin', 'Comparutions aux audiences', 'Plaidoiries', 'Démarches habituelles liées au traitement d’un dossier'],
};

// donnees.aide_juridique : annuaire AVOCATS.BE.
export const aideJuridique = 'Justine Bouvier, Henri Lesne et Claire Guillaume';

// donnees.faq_cabinet (https://www.bouvier.be/faq), intitulés nominaux.
export const avantDeVenir = [
  { t: 'Une demande de conseil', r: 'Prenez contact par téléphone avec le secrétariat au 081 25 01 00 afin de fixer une consultation. Un conseil juridique constructif ne peut être donné sans que le cabinet ait connaissance de votre dossier et des pièces qu’il contient.' },
  { t: 'Un avis de fixation au tribunal', r: 'Dès réception de votre avis de fixation, prenez contact avec le secrétariat afin qu’un avocat puisse vous rencontrer.' },
  { t: 'Des loyers impayés', r: 'En fonction de votre dossier, du montant des arriérés de loyers et de l’attitude de votre locataire, le cabinet pourra vous conseiller afin d’envisager soit une conciliation, soit une procédure judiciaire.' },
  { t: 'Une somme à récupérer', r: 'Une action en récupération de créance est différente selon qu’elle vise une entreprise ou un particulier. Le cabinet analyse vos éventuelles conditions générales et l’historique de la relation pour vous conseiller.' },
  { t: 'Une faillite envisagée', r: 'Se déclarer en faillite n’est pas une décision à prendre à la légère. Il faut analyser les difficultés et vérifier si d’autres solutions sont envisageables.' },
];
