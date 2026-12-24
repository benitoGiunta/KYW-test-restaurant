// Source unique : data/avocats/rive-avocats/{donnees.json,dossier.md,site-actuel/textes}. Rien d’inventé.
export const b = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => b + p;

export const cabinet = {
  nom: 'Rive Avocats',
  rue: 'Rue Patenier 52',
  ville: '5000 Namur',
  carte: 'https://www.openstreetmap.org/?mlat=50.4637958&mlon=4.8466218#map=18/50.46380/4.84662',
  heures: { jours: 'Du lundi au vendredi', plage: '8 h 00 à 17 h 00' },
  bce: '1013.654.255',
};

export const telLien = (t: string) => 'tel:+32' + t.replace(/\D/g, '').slice(1);

export interface Membre {
  slug?: string;
  nom: string;
  titre: string;
  email?: string;
  tel?: string;
  photo?: { src: string; w: number; h: number };
  vignette?: { src: string; w: number; h: number };
  matieres?: string[];
  langues?: string[];
}

export const avocates: Membre[] = [
  {
    slug: 'juliette-richir', nom: 'Juliette Richir', titre: 'Avocate associée, cofondatrice',
    email: 'j.richir@avocat.be', tel: '0473/30.31.12',
    photo: { src: 'photos/richir.webp', w: 800, h: 800 },
    vignette: { src: 'photos/richir-tete.webp', w: 400, h: 500 },
    matieres: ['Droit des étrangers', 'Droit des MENA', 'Droit de la jeunesse', 'Droit de la famille'],
    langues: ['Français', 'Anglais', 'Néerlandais'],
  },
  {
    slug: 'violaine-velle', nom: 'Violaine Velle', titre: 'Avocate associée',
    email: 'violaine.velle@avocat.be', tel: '0472/33.09.58',
    photo: { src: 'photos/velle.webp', w: 500, h: 500 },
    matieres: ['Droit pénal', 'Droit des étrangers', 'Droit de la circulation routière', 'Droit de la jeunesse', 'Droit de la famille'],
  },
  {
    nom: 'Hélène Gribomont', titre: 'Avocate collaboratrice',
    email: 'helene.gribomont@avocat.be',
    photo: { src: 'photos/gribomont.webp', w: 267, h: 360 },
  },
  {
    nom: 'Rosalie Dognies', titre: 'Avocate collaboratrice',
    email: 'rosalie.dognies@avocat.be', tel: '0492/02.14.54',
  },
  { nom: 'Lisa Signore', titre: 'Avocate collaboratrice' },
];

export const equipe = [
  { nom: 'Margaux Gilloteaux', titre: 'Collaboratrice, juriste (droit administratif et droit des étrangers)', texte: 'Elle intervient dans les recours contre les décisions administratives, les dossiers de séjour (dont le séjour lié au travail) et le regroupement familial. Elle parle français, anglais et espagnol.' },
  { nom: 'Marie-Frédérique Biernaux', titre: 'Collaboratrice, assistante sociale et sociologue', texte: '' },
];

export const matieres = [
  { nom: 'Droit de la famille', avocates: ['juliette-richir', 'violaine-velle'],
    situations: ['Divorce', 'Hébergement et mesures alimentaires relatives aux enfants', 'Reconnaissance ou contestation de paternité et de maternité'] },
  { nom: 'Droit de la jeunesse', avocates: ['juliette-richir', 'violaine-velle'],
    situations: ['Mineur en danger', 'Mineur auteur de faits qualifiés infraction', 'Audition d’enfant'] },
  { nom: 'Droit des étrangers', avocates: ['juliette-richir', 'violaine-velle'],
    situations: ['Droits du mineur étranger non accompagné (MENA)', 'Asile et protection subsidiaire', 'Séjours (regroupement familial, régularisation pour raisons humanitaires ou médicales)', 'Aide sociale (Fedasil, CPAS)'] },
  { nom: 'Droit pénal', avocates: ['violaine-velle'],
    situations: ['Infractions', 'Circulation routière'] },
];

export const convictions = [
  { titre: 'Une formation continue', texte: 'Les connaissances juridiques de l’équipe sont entretenues par la formation continue, pour des conseils précis et adaptés à votre situation.' },
  { titre: 'Un réseau psycho-social', texte: 'Assistants sociaux, psychologues, médiateurs et d’autres professionnels avec qui le cabinet collabore, dans ses bureaux ou à l’extérieur.' },
  { titre: 'Engagées auprès des plus vulnérables', texte: 'Un engagement mené sur le terrain : hotspots pour réfugiés, création d’ASBL pour protéger l’intérêt des enfants de familles séparées, actions bénévoles.' },
  { titre: 'L’écoute d’abord', texte: 'Prendre le temps de vous écouter pour identifier vos besoins et proposer des solutions juridiques adaptées à ces besoins.' },
];

export const etapes = [
  { titre: 'Prise de contact', texte: 'Vous nous joignez par téléphone ou par e-mail. Nous fixons un premier rendez-vous pour parler en détail de votre situation.' },
  { titre: 'Premier rendez-vous', texte: 'Le premier rendez-vous peut être gratuit si vous remplissez les conditions de l’aide juridique totalement gratuite. Dans ce cas, envoyez l’ensemble des documents par e-mail avant le rendez-vous. Sinon, le tarif de cet entretien et la convention d’honoraires vous sont communiqués au préalable. Vous exposez votre problème juridique et nous répondons à vos questions. Ce rendez-vous ne vous engage à rien.' },
  { titre: 'Méthode de collaboration', texte: 'Si vous décidez de continuer avec nous, nous définissons ensemble la manière de travailler et vous êtes informé des prochaines étapes. Avant toute action, vous recevez une convention d’honoraires reprenant les tarifs.' },
];


export const liens = [
  { titre: 'Informations générales', items: [
    ['Maison de justice de Namur', 'https://www.maisonsdejustice.be/index.php?id=maison-justice-namur'],
    ['Barreau de Namur', 'http://www.barreaudenamur.be/'],
    ['Droits quotidiens, informations claires sur vos droits', 'https://www.droitsquotidiens.be/fr'],
    ['ASBL Phénix, aide et soins en matière d’assuétudes', 'https://www.asblphenix.be/'],
  ] },
  { titre: 'Famille', items: [
    ['ASBL Parents and Co’M, communication entre parents séparés', 'https://parentsandcom.be/'],
    ['Médiateurs agréés', 'https://search-fbcfm.just.fgov.be/cgi-bemed/liste-mediateur.pl?lg=fr'],
  ] },
  { titre: 'Migration', items: [
    ['Office des étrangers', 'https://dofi.ibz.be/fr'],
    ['Commissariat général aux réfugiés et aux apatrides', 'https://www.cgra.be/fr'],
    ['Association pour le droit des étrangers', 'https://www.adde.be/'],
    ['Fedasil', 'https://www.fedasil.be/fr'],
    ['CINL, accompagnement du public migrant à Namur', 'https://www.cinl.be/'],
    ['Nouveau Saint-Servais', 'https://www.nouveausaintservais-sae.be/'],
    ['APD ASBL, équipe de Namur', 'https://apdasbl.jimdofree.com/accueil/contacts/l-%C3%A9quipe-de-namur/'],
    ['CAI Namur', 'https://cainamur.be/'],
  ] },
  { titre: 'Jeunesse', items: [
    ['SYPA, services agréés de l’aide à la jeunesse de Namur', 'https://asbl-sypa.be/about/'],
    ['Service de l’aide à la jeunesse (SAJ)', 'https://www.aidealajeunesse.cfwb.be/ajss-pro/contacts-coordonneesnbspde-ladministration-etdes-services/saj-services-de-laide-a-la-jeunesse/'],
    ['Service de la protection de la jeunesse (SPJ)', 'https://www.aidealajeunesse.cfwb.be/ajss-pro/contacts-coordonneesnbspde-ladministration-etdes-services/spj-service-de-la-protection-de-la-jeunesse/'],
    ['Service droit des jeunes de Namur', 'https://www.sdj.be/presentation/namur/'],
    ['La Mado, Namur', 'https://www.province.namur.be/mado'],
  ] },
  { titre: 'Pénal et violences', items: [
    ['Écoute violences conjugales, 0800 30 030', 'tel:080030030', 'Page namuroise d’Écoute violences conjugales', 'https://www.ecouteviolencesconjugales.be/services/juridique/ca-vaut-pas-lcoup-chr-de-namur/'],
    ['Portail de la justice en Belgique', 'https://justice.belgium.be/'],
    ['SOS Viol, 0800 98 100', 'tel:080098100'],
    ['Centres de prise en charge des violences sexuelles', 'https://cpvs.belgium.be/fr'],
  ] },
];
