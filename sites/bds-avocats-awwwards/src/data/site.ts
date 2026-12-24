// Contenu : uniquement data/avocats/bds-avocats/ (donnees.json, dossier.md, site-actuel/textes/). Aucune donnée inventée.

export const cabinet = {
  nom: 'BDS Avocats', // accueil et pied du site actuel
  forme: 'Association d’avocats',
  tel: '+32 81 73 30 40', // contact
  telHref: 'tel:+3281733040',
  email: 'info@bds-avocats.be', // contact
  site: 'https://www.bds-avocats.be/',
  adresses: [
    { type: 'Cabinet principal', ville: 'Namur', rue: '776, chaussée de Dinant', cp: '5100', localite: 'Namur', plan: 'https://www.openstreetmap.org/search?query=776%20Chauss%C3%A9e%20de%20Dinant%2C%205100%20Namur' },
    { type: 'Cabinet secondaire', ville: 'Embourg', rue: 'Clos du Sartay 11', cp: '4053', localite: 'Embourg', plan: 'https://www.openstreetmap.org/search?query=Clos%20du%20Sartay%2011%2C%204053%20Embourg' },
  ],
};

// Accueil du site actuel, mots du cabinet.
export const presentation = {
  domaines: 'droit civil (contrats, baux à loyer, succession), droit commercial (sociétés, liquidation, faillite, entreprises en difficulté), droit social et du travail, droit de la famille, droit de la responsabilité civile et des assurances, droit de la construction',
  marc: 'L’association est également attentive et ouverte aux modes alternatifs de règlement des conflits (conciliation, arbitrage, médiation).',
};

// https://www.bds-avocats.be/nos-priorites/
export const priorites = [
  'Une écoute active de vos problématiques',
  'Une clarification de vos attentes et intérêts',
  'Un conseil juridique orienté solutions',
  'Une négociation sécurisée',
  'Une défense procédurale claire',
];

export type Avocat = {
  id: string; prenom: string; nom: string; titre: string; barreau: string | null; inscription: number | null;
  parcours: string[]; matieres: string[]; email: string | null; photo: string;
};

// Fiches https://www.bds-avocats.be/avocat/... (voir dossier.md). Barreau null = non précisé sur le site.
export const avocats: Avocat[] = [
  { id: 'david', prenom: 'Jean-Louis', nom: 'David', titre: 'Avocat associé', barreau: null, inscription: 1984, photo: 'portrait-jean-louis-david', email: 'jl.david@avocat.be',
    parcours: ['Licencié en droit (UCL)', 'Inscrit à la liste des curateurs auprès du Tribunal de l’entreprise de Liège, division Namur'],
    matieres: ['Droit de la famille (séparation, filiation, liquidation de régimes matrimoniaux, successions)', 'Droit des biens (propriété, servitude, baux à loyers et baux commerciaux, autres droits réels)', 'Droit des contrats', 'Droit commercial (contrats, sociétés, ASBL)', 'Droit des entreprises en difficulté (faillite, réorganisation judiciaire)', 'Droit du travail (licenciement et démission)'] },
  { id: 'dharveng', prenom: 'Didier', nom: 'D’Harveng', titre: 'Avocat associé', barreau: 'Namur', inscription: 2000, photo: 'portrait-didier-dharveng', email: 'd.dharveng@avocat.be',
    parcours: ['Licencié en droit (UCL)', 'Ancien membre du Conseil de l’Ordre du barreau de Namur', 'Ancien directeur du Centre de formation professionnelle Namur-Dinant-Luxembourg', 'Juge suppléant au Tribunal de police de Namur'],
    matieres: ['Droit de la circulation routière', 'Responsabilité civile et commerciale, assurances', 'Réparation du dommage', 'Droit de la construction', 'Droit du travail', 'Droit des biens (propriété, servitude, baux à loyers et baux commerciaux, autres droits réels)', 'Droit patrimonial de la famille (liquidation et succession)', 'Droit pénal général'] },
  { id: 'delforge', prenom: 'Murielle', nom: 'Delforge', titre: 'Avocate associée, médiateur agréé', barreau: 'Namur', inscription: 1994, photo: 'portrait-murielle-delforge', email: 'm.delforge@avocat.be',
    parcours: ['Licenciée en droit avec orientation économique (UCL, 1993)', 'Master complémentaire en criminologie (KUL, 1994)', 'Médiateur agréé en matière civile et commerciale depuis 2013', 'Inscrite au barreau de Namur depuis 1994 et au barreau de Liège depuis 2023', 'Inscrite à la liste des curateurs depuis 2006 et praticien de l’insolvabilité des entreprises (liquidation et réorganisation)', 'Assesseur juridique général suppléant de la Chambre exécutive auprès de l’IPI'],
    matieres: ['Droit des entreprises en difficulté', 'Droit des sociétés', 'Médiation en matière économique'] },
  { id: 'philippot', prenom: 'Damien', nom: 'Philippot', titre: 'Avocat', barreau: 'Namur', inscription: 2006, photo: 'portrait-damien-philippot', email: 'd.philippot@avocat.be',
    parcours: ['Licencié en droit (UCL)', 'Certificat en médiation civile et commerciale', 'Ancien membre et président de la Conférence du jeune barreau de Namur', 'Ancien membre du Conseil de l’Ordre des avocats du barreau de Namur', 'Chargé de cours en insolvabilité au Centre de formation professionnelle des avocats de Namur-Dinant-Luxembourg', 'Chargé de cours aux UCLouvain FUCaM Mons (certificat en restructuration et insolvabilité des entreprises)', 'Membre de la commission Insolvabilité des entreprises d’Avocats.be', 'Curateur de faillite'],
    matieres: ['Entreprises en difficulté', 'Droit commercial', 'Droit des contrats'] },
  { id: 'delahaut', prenom: 'Pauline', nom: 'Delahaut', titre: 'Avocate', barreau: 'Namur', inscription: 2023, photo: 'portrait-pauline-delahaut', email: 'pauline.delahaut@avocat.be',
    parcours: ['Master en droit (UCL, 2022)', 'Master complémentaire en notariat (UCL, 2023)', 'Chargée de cours à l’École supérieure des affaires (ESA) en droit des obligations et droit des contrats spéciaux', 'Membre de la Conférence du jeune barreau', 'Administratrice de biens'],
    matieres: ['Droit de la famille (séparation, filiation, liquidation de régimes matrimoniaux, successions)', 'Droit de la jeunesse', 'Droit civil (responsabilité)', 'Droit des contrats (baux, entreprises, mandats)'] },
  { id: 'lebrun', prenom: 'Marie', nom: 'Lebrun', titre: 'Avocate', barreau: 'Namur', inscription: 2023, photo: 'portrait-marie-lebrun', email: 'marie.lebrun@avocat.be',
    parcours: ['Master en droit (UCL, 2023)', 'Certificat en droit des assurances (UCL, 2024-2025)', 'Membre de la Conférence du jeune barreau'],
    matieres: ['Droit de la circulation routière', 'Réparation du dommage', 'Droit des assurances', 'Droit de la famille', 'Droit des contrats'] },
  { id: 'tellier', prenom: 'Guillaume', nom: 'Tellier', titre: 'Avocat', barreau: 'Namur', inscription: 2021, photo: 'portrait-guillaume-tellier', email: null,
    parcours: ['Master en droit (2020)', 'Formation en insolvabilité (2024-2025)', 'Médiateur agréé depuis 2024', 'Chargé de cours à l’École supérieure des affaires (ESA) en déontologie', 'Membre de la Conférence du jeune barreau'],
    matieres: ['Droit pénal', 'Entreprise en difficulté', 'Droit du bail', 'Droit de la jeunesse'] },
  { id: 'thirion', prenom: 'Valérie', nom: 'Thirion', titre: 'Avocate, collaboratrice externe', barreau: null, inscription: null, photo: 'portrait-valerie-thirion', email: 'v.thirion@avocat.be',
    parcours: ['Master en droit (ULiège, 2008)', 'Master complémentaire en droit des technologies de l’information et de la communication (UNamur, 2009)', 'Master en droit administratif (ULiège, 2013)', 'Administratrice de biens'],
    matieres: ['Entreprise en difficulté', 'Droit des obligations et des contrats', 'Droit de la construction'] },
];

// https://www.bds-avocats.be/matieres/ (noms et situations publiés ; aucun texte descriptif publié).
// Rattachement des avocats : rapprochement avec les matières préférentielles des fiches (donnees.json).
export const matieres = [
  { id: 'responsabilite', nom: 'Responsabilité', situations: 'Assurances, roulage', avocats: ['dharveng', 'lebrun', 'delahaut'] },
  { id: 'famille', nom: 'Droit de la famille', situations: 'Filiation, mariage, cohabitation, succession', avocats: ['david', 'dharveng', 'delahaut', 'lebrun'] },
  { id: 'personnes', nom: 'Protection des personnes', situations: null, avocats: [] as string[] },
  { id: 'contrats', nom: 'Droit des contrats', situations: null, avocats: ['philippot', 'david', 'delahaut', 'lebrun', 'thirion'] },
  { id: 'insolvabilite', nom: 'Droit de l’insolvabilité', situations: null, avocats: ['philippot', 'david', 'delforge', 'tellier', 'thirion'] },
  { id: 'mediation', nom: 'Médiation commerciale', situations: null, avocats: ['delforge'] },
  { id: 'economique', nom: 'Droit économique', situations: null, avocats: [] as string[] },
  { id: 'penal', nom: 'Droit pénal', situations: null, avocats: ['dharveng', 'tellier'] },
  { id: 'biens', nom: 'Droit des biens', situations: null, avocats: ['david', 'dharveng'] },
];

// https://www.bds-avocats.be/honoraires-frais/, repris en entier.
export const honoraires = {
  intro: [
    'Les honoraires de l’avocat constituent la contrepartie du travail qu’il accomplit. Ce travail intègre notamment la consultation juridique, la représentation du client devant diverses instances, dont plus couramment les cours et tribunaux, le travail intellectuel et enfin le travail administratif lié à la gestion de son cabinet.',
    'Au sein de notre association, les honoraires sont calculés selon différentes méthodes en fonction du type de dossier. Chacune de ces méthodes est débattue avec nos clients préalablement à toute intervention.',
  ],
  methodes: [
    'La méthode du taux horaire (enregistrement du temps consacré au dossier sur la base d’un taux horaire convenu)',
    'La méthode du pourcentage sur l’enjeu du litige (tenant compte du résultat obtenu)',
    'La méthode du forfait, selon le type d’intervention',
  ],
  horaire: [
    'Depuis le 1er janvier 2014, les avocats sont assujettis à la TVA. Les honoraires et frais mentionnés ci-dessous sont à majorer de 21 %.',
    'En cas d’application de la méthode du taux horaire et, sauf convention particulière avec le client, les honoraires de l’avocat sont facturés au taux horaire de 145,00 € HTVA.',
    'Les temps d’attente aux audiences et de déplacements sont facturés au taux horaire de 72,50 € HTVA.',
    'Les honoraires couvrent non seulement les prestations de l’avocat titulaire du dossier, mais également ceux liés à l’intervention des collaborateurs travaillant sous sa responsabilité.',
    'Le cabinet consacre à la gestion du dossier le temps qu’il juge nécessaire pour le mener à bonne fin, et ce quel que soit l’enjeu.',
    'En cas de gain partiel ou total du dossier, une commission supplémentaire pourra être réclamée à concurrence d’un pourcentage à déterminer du montant total récupéré ou épargné pour le client.',
  ],
  frais: [
    ['Frais d’ouverture de dossier', '50,00 €'], ['Correspondance ordinaire', '10,00 €'],
    ['Correspondance recommandée (outre les frais de recommandé)', '13,41 €'], ['Correspondance circulaire (par destinataire)', '5,50 €'],
    ['Copies, photocopies, impression d’e-mails, récépissé de fax (par page)', '0,25 €'], ['Envoi de fax', '1,00 €'],
    ['Frais de déplacement (par km)', '0,60 €'], ['Archivage (selon l’importance du dossier)', 'entre 10 et 50,00 €'],
  ],
  facturation: [
    'Afin de tenir le client informé du coût de son intervention, l’avocat réclamera des provisions adéquates et établira un état de frais et honoraires intermédiaire une fois par an.',
    'Les demandes de provision et états d’honoraires sont payables conformément aux dispositions de la loi du 2 août 2002 sur les retards de paiement, qui prévoit notamment le paiement dans un délai de 30 jours à dater de la réception de la facture et l’application d’office d’intérêts moratoires en cas de retard de paiement.',
    'En cas de non-paiement dans ce délai, l’avocat se réserve le droit de suspendre l’exécution de sa mission, ce dont il informera le client en attirant son attention sur les conséquences éventuelles qui pourraient en résulter.',
    'Le client informe l’avocat quant à la possibilité de bénéficier de l’intervention totale ou partielle d’un tiers payant (par exemple une assurance protection juridique).',
  ],
};

export const publication = {
  titre: 'Dommage aux biens : la vétusté aux oubliettes ? Pas si vite', date: '26 mars 2026', iso: '2026-03-26',
  auteurs: 'Didier D’Harveng et Marie Lebrun',
  url: 'https://www.bds-avocats.be/actualites/dommage-aux-biens-la-vetuste-aux-oubliettes-pas-si-vite/',
};
