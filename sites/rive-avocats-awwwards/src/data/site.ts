// Données : data/avocats/rive-avocats/ (A = rive-avocats.be, P = /notre-philosophie, JR = /juliette-richir, VV = /violaine-velle, BCE 1013654255).
export const cabinet = {
  nom: 'Rive Avocats', // A
  rue: 'Rue Patenier 52', cp: '5000', commune: 'Namur', // A
  geo: { lat: 50.4637958, lon: 4.8466218 }, // OSM
  horaires: 'Du lundi au vendredi, de 8 h à 17 h', // A
  presentation: 'Chez Rive Avocats, chaque client est unique. Nous croyons que l’écoute est la première étape d’une réponse juridique pertinente et humaine.', // A
  accueil: 'À Namur, notre cabinet vous accueille dans un cadre serein et accessible.', // A
  histoire: 'Le cabinet Rive Avocats est né de la volonté de deux avocates de mettre l’humain au centre de leur pratique.', // A
};
export const credit = 'Photos : Rive Avocats';

export const tel = (n: string) => 'tel:+32' + n.replace(/\D/g, '').slice(1);

export const avocates = [
  { id: 'richir', nom: 'Juliette Richir', initiales: 'JR', titre: 'Avocate associée, cofondatrice', tel: '0473/30.31.12', email: 'j.richir@avocat.be', // A, JR
    matieres: ['Droit des étrangers', 'Droit des MENA', 'Droit de la jeunesse', 'Droit de la famille'], langues: 'Français, anglais, néerlandais',
    formation: ['Licence en droit, Université de Namur et UCLouvain', 'LLM en droit international, Université de Cape Town'],
    bio: ['Avocate depuis 2016. Elle dispense des formations en droit des étrangers et en droit de la famille (assistants sociaux, tuteurs, éducateurs) et intervient dans les écoles sur les réalités de la migration.', 'Elle a été volontaire à plusieurs reprises au camp de Moria, à Lesbos, auprès de European Lawyers in Lesvos, et a cofondé l’ASBL Parents and Co’M.'] },
  { id: 'velle', nom: 'Violaine Velle', initiales: 'VV', titre: 'Avocate associée', tel: '0472/33.09.58', email: 'violaine.velle@avocat.be', // A, VV
    matieres: ['Droit pénal', 'Droit de la circulation routière', 'Droit de la jeunesse', 'Droit de la famille', 'Droit des étrangers'], langues: null,
    formation: ['Master en droit (justice civile et pénale), UCLouvain, 2017', 'Certificat d’aptitude à la profession d’avocat (CAPA), 2018', 'Certificat universitaire en droits de l’enfant, 2018'],
    bio: ['Active principalement en droit pénal, droit de la famille, droit de la jeunesse et droit des étrangers, elle plaide régulièrement devant les juridictions.', 'Elle a enseigné le droit des étrangers pendant deux ans en haute école.'] },
];

export const equipe = [
  { id: 'gribomont', nom: 'Hélène Gribomont', initiales: 'HG', titre: 'Avocate collaboratrice', email: 'helene.gribomont@avocat.be' }, // A, HG
  { id: 'dognies', nom: 'Rosalie Dognies', initiales: 'RD', titre: 'Avocate collaboratrice', email: 'rosalie.dognies@avocat.be' }, // A
  { id: 'signore', nom: 'Lisa Signore', initiales: 'LS', titre: 'Avocate collaboratrice', email: null }, // JR
  { id: 'gilloteaux', nom: 'Margaux Gilloteaux', initiales: 'MG', titre: 'Juriste (droit administratif et droit des étrangers). Français, anglais, espagnol', email: null }, // JR
  { id: 'biernaux', nom: 'Marie-Frédérique Biernaux', initiales: 'MB', titre: 'Assistante sociale et sociologue', email: null }, // JR
];

export const matieres = [ // mots de A ; avocates : pages personnelles
  { id: 'famille', nom: 'Droit de la famille', situations: ['Divorce', 'Hébergement et mesures alimentaires relatives aux enfants', 'Reconnaissance ou contestation de paternité, de maternité'], avocates: ['Juliette Richir', 'Violaine Velle'] },
  { id: 'jeunesse', nom: 'Droit de la jeunesse', situations: ['Mineur en danger', 'Mineur auteur de faits qualifiés infraction', 'Audition d’enfant'], avocates: ['Juliette Richir', 'Violaine Velle'] },
  { id: 'etrangers', nom: 'Droit des étrangers', situations: ['Droits du mineur étranger non accompagné (MENA)', 'Asile et protection subsidiaire', 'Séjours : regroupement familial, régularisation pour raisons humanitaires ou médicales', 'Aide sociale (Fedasil, CPAS)'], avocates: ['Juliette Richir', 'Violaine Velle'] },
  { id: 'penal', nom: 'Droit pénal', situations: ['Infractions', 'Circulation routière'], avocates: ['Violaine Velle'] },
];

export const etapes = [ // A, processus
  { titre: 'Vous nous contactez', texte: 'Par téléphone ou par e-mail. Nous fixons un premier rendez-vous pour parler en détail de votre situation.' },
  { titre: 'Premier rendez-vous', texte: 'Vous exposez votre problème juridique et nous répondons à vos questions. Ce rendez-vous ne vous engage à rien.' },
  { titre: 'Nous définissons la suite', texte: 'Nous convenons de la manière de travailler. Avant toute action, vous recevez une convention d’honoraires reprenant les tarifs.' },
];

export const premierRdv = 'Ce premier rendez-vous peut être gratuit si vous êtes dans les conditions pour bénéficier de l’aide juridique totalement gratuite ; dans ce cas, l’intégralité des documents doit être envoyée au préalable par e-mail. Sinon, le tarif de cet entretien vous est communiqué au préalable, ainsi que la convention d’honoraires.'; // A

export const engagements = [ // P, A
  { titre: 'Un réseau psychosocial à vos côtés', texte: 'Les enjeux juridiques touchent souvent à la vie personnelle. Le cabinet collabore avec des assistants sociaux, des psychologues, des médiateurs et d’autres professionnels, dans ses bureaux ou à l’extérieur.' },
  { titre: 'Une attention aux plus vulnérables', texte: 'Un engagement sur le terrain : hotspots pour réfugiés, création d’ASBL pour protéger l’intérêt des enfants de familles séparées, actions bénévoles.' },
  { titre: 'Écouter, comprendre, agir', texte: 'Prendre le temps de vous écouter pour identifier vos besoins et proposer des solutions juridiques adaptées.' },
];
