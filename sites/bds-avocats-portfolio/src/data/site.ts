// Contenu : data/avocats/bds-avocats/{donnees.json, dossier.md, site-actuel/textes/}. Rien d'illustratif :
// un fait non publié par le cabinet n'apparaît pas.

export const site = {
  nom: 'BDS – Avocats',
  forme: 'Association d’avocats',
  adresse: { rue: '776, chaussée de Dinant', cp: '5100', commune: 'Namur' },
  secondaire: { rue: 'Clos du Sartay 11', cp: '4053', commune: 'Embourg' },
  telephone: '+32 81 73 30 40',
  email: 'info@bds-avocats.be',
  bce: '0446 030 249',
  bcePhilippot: '0765.526.176',
  siteActuel: 'https://www.bds-avocats.be/',
  presentation: 'L’association réunit des avocats associés et une équipe de collaborateurs.',
  domaines: 'Les domaines des collaborateurs touchent principalement au droit civil (contrats, baux à loyer, succession) et au droit commercial (sociétés, liquidation, faillite, entreprises en difficulté). S’y ajoutent le droit social et du travail, le droit de la famille, la responsabilité civile et les assurances ainsi que le droit de la construction.',
  modes: 'L’association est également attentive et ouverte aux modes alternatifs de règlement des conflits (conciliation, arbitrage, médiation).',
  priorites: [
    'Une écoute active de vos problématiques',
    'Une clarification de vos attentes et intérêts',
    'Un conseil juridique orienté solutions',
    'Une négociation sécurisée',
    'Une défense procédurale claire',
  ],
  publication: {
    titre: 'Dommage aux biens : la vétusté aux oubliettes\u00a0? Pas si vite',
    date: '26 mars 2026',
    auteurs: 'Didier D’Harveng et Marie Lebrun',
    url: 'https://www.bds-avocats.be/actualites/dommage-aux-biens-la-vetuste-aux-oubliettes-pas-si-vite/',
  },
};

export interface Avocat {
  id: string; nom: string; titre: string; barreau: string | null; inscription: number | null;
  email: string | null; formation: string[]; fonctions: string[]; matieres: string[];
}
const famille = 'Droit de la famille (séparation, filiation, liquidation de régimes matrimoniaux, successions)';
const biens = 'Droit des biens (propriété, servitude, baux à loyers et baux commerciaux, autres droits réels)';

export const avocats: Avocat[] = [
  { id: 'jean-louis-david', nom: 'Jean-Louis David', titre: 'Avocat associé', barreau: null, inscription: 1984, email: 'jl.david@avocat.be',
    formation: ['Licencié en droit (UCL)'],
    fonctions: ['Inscrit à la liste des curateurs auprès du Tribunal de l’entreprise de Liège, division Namur'],
    matieres: [famille, biens, 'Droit des contrats', 'Droit commercial (contrats, sociétés, ASBL)', 'Droit des entreprises en difficulté (faillite, réorganisation judiciaire)', 'Droit du travail (licenciement et démission)'] },
  { id: 'didier-dharveng', nom: 'Didier D’Harveng', titre: 'Avocat associé', barreau: 'Namur', inscription: 2000, email: 'd.dharveng@avocat.be',
    formation: ['Licencié en droit (UCL)'],
    fonctions: ['Ancien membre du Conseil de l’Ordre du barreau de Namur', 'Ancien directeur du Centre de formation professionnelle Namur-Dinant-Luxembourg', 'Juge suppléant au Tribunal de police de Namur'],
    matieres: ['Droit de la circulation routière', 'Responsabilité civile et commerciale, assurances', 'Réparation du dommage', 'Droit de la construction', 'Droit du travail', biens, 'Droit patrimonial de la famille (liquidation et succession)', 'Droit pénal général'] },
  { id: 'murielle-delforge', nom: 'Murielle Delforge', titre: 'Avocate associée, médiateur agréé', barreau: 'Namur', inscription: 1994, email: 'm.delforge@avocat.be',
    formation: ['Licenciée en droit avec orientation économique (UCL, 1993)', 'Master complémentaire en criminologie (KUL, 1994)', 'Médiateur agréé en matière civile et commerciale depuis 2013'],
    fonctions: ['Inscrite au barreau de Namur depuis 1994 et au barreau de Liège depuis 2023', 'Inscrite à la liste des curateurs depuis 2006, praticienne de l’insolvabilité des entreprises (liquidation et réorganisation)', 'Assesseur juridique général suppléant de la Chambre exécutive auprès de l’IPI'],
    matieres: ['Droit des entreprises en difficulté', 'Droit des sociétés', 'Médiation en matière économique'] },
  { id: 'damien-philippot', nom: 'Damien Philippot', titre: 'Avocat', barreau: 'Namur', inscription: 2006, email: 'd.philippot@avocat.be',
    formation: ['Licencié en droit (UCL)', 'Certificat en médiation civile et commerciale'],
    fonctions: ['Ancien membre et président de la Conférence du Jeune Barreau de Namur', 'Ancien membre du Conseil de l’Ordre des avocats du barreau de Namur', 'Chargé de cours en insolvabilité au Centre de formation professionnelle des avocats de Namur-Dinant-Luxembourg', 'Chargé de cours aux UCLouvain FUCaM Mons (certificat en restructuration et insolvabilité des entreprises)', 'Membre de la Commission Insolvabilité des entreprises d’AVOCATS.BE', 'Curateur de faillite'],
    matieres: ['Entreprises en difficulté', 'Droit commercial', 'Droit des contrats'] },
  { id: 'pauline-delahaut', nom: 'Pauline Delahaut', titre: 'Avocate', barreau: 'Namur', inscription: 2023, email: 'pauline.delahaut@avocat.be',
    formation: ['Master en droit (UCL, 2022)', 'Master complémentaire en notariat (UCL, 2023)'],
    fonctions: ['Chargée de cours à l’École supérieure des affaires (ESA) en droit des obligations et droit des contrats spéciaux', 'Membre de la Conférence du jeune barreau', 'Administratrice de biens'],
    matieres: [famille, 'Droit de la jeunesse', 'Droit civil (responsabilité)', 'Droit des contrats (baux, entreprise, mandats)'] },
  { id: 'marie-lebrun', nom: 'Marie Lebrun', titre: 'Avocate', barreau: 'Namur', inscription: 2023, email: 'marie.lebrun@avocat.be',
    formation: ['Master en droit (UCL, 2023)', 'Certificat en droit des assurances (UCL, 2024-2025)'],
    fonctions: ['Membre de la Conférence du jeune barreau'],
    matieres: ['Droit de la circulation routière', 'Réparation du dommage', 'Droit des assurances', 'Droit de la famille', 'Droit des contrats'] },
  { id: 'guillaume-tellier', nom: 'Guillaume Tellier', titre: 'Avocat', barreau: 'Namur', inscription: 2021, email: null,
    formation: ['Master en droit (2020)', 'Formation en insolvabilité (2024-2025)', 'Médiateur agréé depuis 2024'],
    fonctions: ['Chargé de cours à l’École supérieure des affaires (ESA) en déontologie', 'Membre de la Conférence du jeune barreau'],
    matieres: ['Droit pénal', 'Entreprises en difficulté', 'Droit du bail', 'Droit de la jeunesse'] },
  { id: 'valerie-thirion', nom: 'Valérie Thirion', titre: 'Avocate (collaboratrice externe)', barreau: null, inscription: null, email: 'v.thirion@avocat.be',
    formation: ['Master en droit (ULiège, 2008)', 'Master complémentaire en droit des technologies de l’information et de la communication (UNamur, 2009)', 'Master en droit administratif (ULiège, 2013)'],
    fonctions: ['Administratrice de biens'],
    matieres: ['Entreprises en difficulté', 'Droit des obligations et des contrats', 'Droit de la construction'] },
];

export type Public = 'particulier' | 'entreprise';
export const publics: Public[] = ['particulier', 'entreprise'];

export interface Matiere { id: string; nom: string; avocats: string[]; themes: Partial<Record<Public, string[]>> }
const ids = (...n: string[]) => n;
export const matieres: Matiere[] = [
  { id: 'famille', nom: 'Droit de la famille', avocats: ids('jean-louis-david', 'didier-dharveng', 'pauline-delahaut', 'marie-lebrun'),
    themes: { particulier: ['Filiation', 'Mariage et cohabitation', 'Séparation', 'Liquidation de régimes matrimoniaux', 'Successions'] } },
  { id: 'responsabilite', nom: 'Responsabilité', avocats: ids('didier-dharveng', 'marie-lebrun', 'pauline-delahaut'),
    themes: { particulier: ['Assurances et roulage', 'Réparation du dommage'], entreprise: ['Responsabilité civile et commerciale', 'Assurances'] } },
  { id: 'contrats', nom: 'Droit des contrats', avocats: ids('damien-philippot', 'jean-louis-david', 'pauline-delahaut', 'marie-lebrun', 'valerie-thirion'),
    themes: { particulier: ['Baux à loyer', 'Mandats', 'Contrats d’entreprise'], entreprise: ['Contrats commerciaux', 'Baux commerciaux', 'Sociétés et ASBL'] } },
  { id: 'biens', nom: 'Droit des biens', avocats: ids('jean-louis-david', 'didier-dharveng'),
    themes: { particulier: ['Propriété', 'Servitudes', 'Baux à loyer'], entreprise: ['Baux commerciaux', 'Autres droits réels'] } },
  { id: 'penal', nom: 'Droit pénal', avocats: ids('didier-dharveng', 'guillaume-tellier'), themes: { particulier: ['Droit pénal général'] } },
  { id: 'insolvabilite', nom: 'Droit de l’insolvabilité', avocats: ids('damien-philippot', 'jean-louis-david', 'murielle-delforge', 'guillaume-tellier', 'valerie-thirion'),
    themes: { entreprise: ['Entreprises en difficulté', 'Faillite', 'Réorganisation judiciaire', 'Liquidation'] } },
  { id: 'mediation-commerciale', nom: 'Médiation commerciale', avocats: ids('murielle-delforge'), themes: { entreprise: ['Médiation en matière économique'] } },
];

export const matiere = (id: string) => matieres.find((m) => m.id === id)!;
export const themesDe = (id: string, p: Public) => matiere(id).themes[p] ?? [];
export const deuxPublics = (id: string) => publics.every((p) => themesDe(id, p).length > 0);
export const avocatsDe = (id: string) => matiere(id).avocats.map((a) => avocats.find((x) => x.id === a)!);
export const photo = (a: Avocat) => `/photos/fiche-${a.id}.webp`;
export const pastille = (a: Avocat) => `/photos/pastille-${a.id}.webp`;

export const portes: Record<Public, { slug: string; titre: string; libelle: string; cote: string; intro: string; apercu: string[]; matieres: string[]; aussi: string[] }> = {
  particulier: {
    slug: 'particuliers', titre: 'Vous êtes un particulier', libelle: 'Particulier', cote: 'côté particulier',
    intro: 'Pour vos questions de famille, de logement, de responsabilité ou de droit pénal.',
    apercu: ['Famille et successions', 'Responsabilité et roulage', 'Baux et biens'],
    matieres: ['famille', 'responsabilite', 'contrats', 'biens', 'penal'],
    aussi: ['Protection des personnes', 'Droit social et du travail', 'Droit de la construction', 'Droit de la jeunesse'],
  },
  entreprise: {
    slug: 'entreprises', titre: 'Vous dirigez une entreprise', libelle: 'Entreprise', cote: 'côté entreprise',
    intro: 'Pour les difficultés de l’entreprise, les contrats, les baux commerciaux et la responsabilité.',
    apercu: ['Insolvabilité', 'Contrats et sociétés', 'Médiation commerciale'],
    matieres: ['insolvabilite', 'contrats', 'mediation-commerciale', 'biens', 'responsabilite'],
    aussi: ['Droit économique', 'Droit social et du travail', 'Droit de la construction'],
  },
};
export const autre = (p: Public): Public => (p === 'particulier' ? 'entreprise' : 'particulier');

/** La couture : matières présentes des deux côtés. `depart` = côté déjà ouvert. */
export const couture: { id: string; etiquette: string; depart: Public | null }[] = [
  { id: 'contrats', etiquette: 'Contrats', depart: null },
  { id: 'biens', etiquette: 'Droit des biens', depart: null },
  { id: 'responsabilite', etiquette: 'Responsabilité', depart: null },
];

// Page honoraires du cabinet (www.bds-avocats.be/honoraires-frais/), reprise en entier (déontologie § 2.7).
export const honoraires = {
  intro: [
    'Les honoraires de l’avocat constituent la contrepartie du travail qu’il accomplit. Ce travail intègre notamment la consultation juridique, la représentation du client devant diverses instances, dont plus couramment les cours et tribunaux, le travail intellectuel et enfin le travail administratif lié à la gestion de son cabinet.',
    'L’avocat fixe librement le montant de ses honoraires et a le devoir de le faire avec une juste modération (article 459 du Code judiciaire).',
  ],
  methodes: [
    'La méthode du taux horaire (enregistrement du temps consacré au dossier sur la base d’un taux horaire convenu)',
    'La méthode du pourcentage sur l’enjeu du litige (tenant compte du résultat obtenu)',
    'La méthode du forfait, selon le type d’intervention',
  ],
  debat: 'La méthode de calcul est débattue avec le client avant toute intervention.',
  taux: [
    'Depuis le 1er janvier 2014, les avocats sont assujettis à la TVA. Les honoraires et frais mentionnés ci-dessous sont à majorer de 21 %.',
    'En cas d’application de la méthode du taux horaire et, sauf convention particulière avec le client, les honoraires de l’avocat sont facturés au taux horaire de 145,00 € HTVA.',
    'Les temps d’attente aux audiences et de déplacements sont facturés au taux horaire de 72,50 € HTVA.',
    'Les honoraires couvrent non seulement les prestations de l’avocat titulaire du dossier, mais également ceux liés à l’intervention des collaborateurs travaillant sous sa responsabilité.',
    'En cas de gain partiel ou total du dossier, une commission supplémentaire pourra être réclamée à concurrence d’un pourcentage à déterminer du montant total récupéré ou épargné pour le client.',
  ],
  frais: [
    ['Frais d’ouverture de dossier', '50,00 €'], ['Correspondance ordinaire', '10,00 €'], ['Correspondance recommandée (outre les frais de recommandé)', '13,41 €'],
    ['Correspondance circulaire (par destinataire)', '5,50 €'], ['Copies, photocopies, impression d’e-mails, récépissé de fax (par page)', '0,25 €'],
    ['Envoi de fax', '1,00 €'], ['Frais de déplacement (par km)', '0,60 €'], ['Archivage (selon l’importance du dossier)', 'entre 10 et 50,00 €'],
  ],
  paiement: [
    'Afin de tenir le client informé du coût de son intervention, l’avocat réclamera des provisions adéquates et établira un état de frais et honoraires intermédiaire une fois par an.',
    'Les demandes de provision et états d’honoraires sont payables conformément à la loi du 2 août 2002 sur les retards de paiement, qui prévoit notamment le paiement dans un délai de 30 jours à dater de la réception de la facture et l’application d’office d’intérêts moratoires en cas de retard.',
    'En cas de non-paiement dans ce délai, l’avocat se réserve le droit de suspendre l’exécution de sa mission, ce dont il informera le client en attirant son attention sur les conséquences éventuelles.',
    'Le client informe l’avocat quant à la possibilité de bénéficier de l’intervention totale ou partielle d’un tiers payant (ex. : assurance protection juridique).',
  ],
};

export const description = `${site.nom}, association d’avocats à Namur et Embourg : matières, équipe, honoraires et contact.`;
export const adresseLigne = (a = site.adresse) => `${a.rue}, ${a.cp} ${a.commune}`;
export const telHref = () => `tel:${site.telephone.replace(/[^+\d]/g, '')}`;
export const pageFormulaire = '/exposer-votre-situation/';
