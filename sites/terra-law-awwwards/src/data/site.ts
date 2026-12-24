// Toutes les données viennent de data/avocats/terra-law/donnees.json et dossier.md (24/12/2026).
export const cabinet = {
  nom: 'Terra Law', // site du cabinet
  forme: 'SRL', // BCE
  bce: '1039.337.479', // BCE
  tva: 'BE 1039.337.479', // BCE
  rue: 'Rue Jean-Baptiste Brabant 56', // site, BCE
  cp: '5000', ville: 'Namur',
  geo: { lat: 50.4641633, lon: 4.8730387 },
  barreau: 'barreau de Namur-Dinant', // annuaire AVOCATS.BE
  // « Cabinet d’avocats en droit … » : présentation du site du cabinet
  phrase: 'Cabinet d’avocats en droit de l’immobilier, de l’urbanisme, administratif et de l’environnement.',
  publics: 'Le cabinet offre ses services juridiques aux collectivités locales, aux particuliers et aux entreprises.',
  plan: 'https://www.openstreetmap.org/?mlat=50.4641633&mlon=4.8730387#map=18/50.4641633/4.8730387',
};
export const adresse = `${cabinet.rue}, ${cabinet.cp} ${cabinet.ville}`;
// Sociétés des associés (BCE, administrateurs)
export const structures = [
  ['Terra Law, SRL', '1039.337.479'],
  ['JBE LAW, SRL (Julien Bouillard)', '0693.703.220'],
  ['Société de Me Gautier Beaujean', '0766.942.574'],
  ['Sophie BAUDOIN Avocate, SRL', '1035.072.548'],
];
export const liens = {
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};
export const telHref = (t: string) => `tel:+32${t.replace(/\s/g, '').slice(1)}`;
export const nb = (t: string) => t.replace(/ /g, '\u00a0');
export const slug = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export interface Avocat {
  id: string; nom: string; titre: string; groupe: 'associes' | 'avocats' | 'groupe';
  matieres: string[]; texte: string; formation: string[]; tel: string | null; email: string | null; aide: boolean;
}
// Fiches du site du cabinet ; aide juridique : annuaire AVOCATS.BE
export const avocats: Avocat[] = [
  { id: 'julien-bouillard', nom: 'Julien Bouillard', titre: 'Avocat associé', groupe: 'associes',
    matieres: ['Urbanisme', 'Environnement', 'Droit immobilier', 'Droit des biens', 'Droit locatif', 'Droit administratif et communal', 'Droit de la construction', 'Marchés publics'],
    texte: 'Avocat depuis 2008, il est actif principalement en droit de l’urbanisme et de l’environnement (recours administratif, Conseil d’État, infractions), en droit immobilier et en droit des biens (notamment le contentieux locatif, les conflits de voisinage et les servitudes). Il assiste ses clients dans la rédaction des actes liés à ces matières, dans les négociations et devant les cours et tribunaux. Il a été trésorier de la Conférence du Jeune Barreau de Namur de 2009 à 2011.',
    formation: [], tel: '0496 17 79 92', email: 'j.bouillard@terra.law', aide: false },
  { id: 'gautier-beaujean', nom: 'Gautier Beaujean', titre: 'Avocat associé', groupe: 'associes',
    matieres: ['Urbanisme', 'Marchés publics', 'Droit immobilier', 'Environnement', 'Droit des biens', 'Droit administratif et communal'],
    texte: 'Au barreau de Namur depuis 2007, il assiste ses clients en droit public et immobilier au sens large (urbanisme, marchés publics, environnement, droit des biens). Il a commencé sa carrière aux Pays-Bas, au service juridique de la Province du Limbourg, avant de rejoindre le barreau de Bruxelles. Il contribue régulièrement à la rédaction de publications, dont « Le droit de la prévention incendie en Wallonie » (2021).',
    formation: ['Master complémentaire en droit de l’environnement, Université de Gand', 'Master complémentaire en droit public immobilier, Facultés Universitaires Saint-Louis', 'Attestation de formation à la procédure de cassation en matière pénale'],
    tel: '0474 78 44 07', email: 'g.beaujean@terra.law', aide: false },
  { id: 'sophie-baudoin', nom: 'Sophie Baudoin', titre: 'Avocate associée', groupe: 'associes',
    matieres: ['Urbanisme', 'Droit administratif', 'Droit de la construction', 'Marchés publics', 'Droit immobilier', 'Droit des biens'],
    texte: 'Elle traite des dossiers en urbanisme, en droit administratif, en droit de la construction et en marchés publics, ainsi qu’en matières plus civilistes comme l’immobilier et le droit des biens.',
    formation: ['Master en droit, Université catholique de Louvain'], tel: '0473 76 42 05', email: 's.baudoin@terra.law', aide: true },
  { id: 'lucas-conroux', nom: 'Lucas Conroux', titre: 'Avocat', groupe: 'avocats',
    matieres: ['Urbanisme', 'Environnement', 'Droit des biens', 'Voiries', 'Droit administratif et communal'],
    texte: 'Il collabore avec Me Julien Bouillard et Me Gautier Beaujean. Ses matières préférentielles sont le droit de l’urbanisme et de l’environnement.',
    formation: ['Master en droit, obtenu avec grade, Université catholique de Louvain'], tel: null, email: null, aide: true },
  { id: 'nelson-gattucci', nom: 'Nelson Gattucci', titre: 'Avocat', groupe: 'avocats',
    matieres: ['Urbanisme', 'Environnement', 'Droit administratif et communal', 'Voiries'],
    texte: 'Il collabore avec Me Julien Bouillard et Me Gautier Beaujean. Il pratique notamment le droit de l’urbanisme et le droit administratif.',
    formation: ['Master en droit public, Université catholique de Louvain'], tel: '0494 08 36 98', email: 'n.gattucci@terra.law', aide: true },
  { id: 'chloe-playoust', nom: 'Chloé Playoust', titre: 'Avocate', groupe: 'avocats',
    matieres: ['Marchés publics', 'Subsides', 'Fiscalité communale', 'Droit de la construction', 'Droit immobilier'],
    texte: 'Elle collabore avec Me Sophie Baudoin et Me Gautier Beaujean. Elle intervient principalement en droit des subsides et en marchés publics.',
    formation: ['Master en droit, Université libre de Bruxelles'], tel: '0470 59 86 46', email: 'c.playoust@terra.law', aide: true },
  { id: 'louise-kramski', nom: 'Louise Kramski', titre: 'Avocate', groupe: 'avocats',
    matieres: ['Urbanisme', 'Environnement', 'Droit immobilier', 'Droit de la construction', 'Droit des biens'],
    texte: 'Elle collabore avec Me Julien Bouillard et Me Sophie Baudoin. Elle développe une pratique orientée vers le droit de l’urbanisme, le droit immobilier et le droit des biens.',
    formation: ['Master en droit, Université catholique de Louvain'], tel: '0496 80 50 02', email: 'l.kramski@terra.law', aide: true },
  { id: 'loic-anciaux', nom: 'Loïc Anciaux de Faveaux', titre: 'Avocat groupé', groupe: 'groupe',
    matieres: ['Droit des assurances', 'Circulation routière', 'Droit social', 'Droit des étrangers'],
    texte: 'Au barreau de Namur depuis le 1er octobre 2000, il pratique le droit des assurances et de la circulation routière au sens large (défense devant le tribunal de police, indemnisation du dommage consécutif à un accident), ainsi que le droit social et le droit des étrangers.',
    formation: [], tel: '0478 28 89 49', email: 'l.anciaux.de.faveaux@avocat.be', aide: true },
];
export const associes = avocats.filter((a) => a.groupe === 'associes');
export const de = (matiere: string) => avocats.filter((a) => a.matieres.includes(matiere));

// Page « Matières » du cabinet, mots du cabinet
export const matieres: [string, string[]][] = [
  ['Urbanisme', ['Permis d’urbanisme et d’urbanisation', 'Recours contre le permis d’un tiers devant le Conseil d’État', 'Recours contre un refus de permis devant le Conseil d’État', 'Infractions : procédure devant les juridictions civiles et pénales', 'Démarches préparatoires auprès des autorités compétentes']],
  ['Environnement', ['Permis d’environnement, permis unique', 'Évaluation des incidences', 'Infractions : procédure administrative et judiciaire', 'Recours contre le permis d’un tiers devant le Conseil d’État', 'Recours contre un refus de permis devant le Conseil d’État']],
  ['Voiries', ['Décret du 6 février 2014', 'Suivi de la procédure de création, modification ou suppression de voirie', 'Prescription extinctive et acquisitive', 'Responsabilité du gestionnaire', 'Procédure au Conseil d’État', 'Mobilité']],
  ['Droit administratif et communal', ['Responsabilité des pouvoirs publics', 'Droit public communal', 'Domanialité publique', 'Litiges en matière de taxation communale', 'Voirie (demande de modification, recours administratif, prescription)', 'Expropriation publique', 'Compétences communales']],
  ['Marchés publics', ['Procédures de passation', 'Contentieux de l’attribution', 'Contentieux de l’exécution', 'PPP, contrats de concessions']],
  ['Subsides', ['Assistance dans les demandes de subsides', 'Conditions d’octroi et obligations des bénéficiaires', 'Contestation des décisions de refus ou de retrait', 'Litiges relatifs au remboursement des subsides']],
  ['Fiscalité communale', ['Taxes et redevances communales', 'Rédaction et analyse des règlements fiscaux', 'Réclamations contre les taxes communales', 'Recours administratifs et judiciaires']],
  ['Droit immobilier', ['Litiges en matière de vente immobilière', 'Copropriété, baux']],
  ['Droit des biens', ['Servitudes (vues, passages, distances…)', 'Voiries et chemins vicinaux', 'Conflit de voisinage', 'Expropriation']],
  ['Droit de la construction', ['Rédaction de contrats d’entreprise ou de missions d’architectes', 'Assistance en cas de litiges lors de l’exécution', 'Expertise']],
  ['Droit locatif', ['Bail de chasse', 'Bail de droit commun', 'Bail de résidence principale']],
  ['Droit des assurances', []],
];

// Actualités publiées par le cabinet (titres exacts)
export const actualites = [
  ['2026-11-27', 'Alignement et zone de recul des voiries régionales en Wallonie', 'https://www.terra.law/fr/actualites/alignement-et-zone-de-recul-des-voiries-regionales-en-wallonie/'],
  ['2026-08-07', 'Nouveau décret wallon sur les câbles et canalisations souterrains (PICAA)', 'https://www.terra.law/fr/actualites/nouveau-decret-wallon-sur-les-cables-et-canalisations-souterrains-picaa/'],
  ['2026-06-05', 'Jurisprudence CoDT : dispense de permis d’urbanisme pour l’asphaltage des voies lentes', 'https://www.terra.law/fr/actualites/jurisprudence-codt-dispense-de-permis-durbanisme-pour-lasphaltage-des-voies-lentes/'],
  ['2026-05-18', 'Marchés publics : interdiction de suspendre unilatéralement un chantier en cas de litige financier', 'https://www.terra.law/fr/actualites/marches-publics-interdiction-de-suspendre-unilateralement-un-chantier-en-cas-de-litige-financier/'],
  ['2026-04-26', 'Vers un droit communal wallon de la prévention incendie unifié ?', 'https://www.terra.law/fr/actualites/vers-un-droit-communal-wallon-de-la-prevention-incendie-unifie/'],
];
export const dateFr = (d: string) => new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d));
