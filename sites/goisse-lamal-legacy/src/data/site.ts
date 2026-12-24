// Source unique : data/avocats/goisse-lamal/{donnees.json,dossier.md,site-actuel/textes}. Rien d'inventé.
export const u = (chemin = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${chemin.replace(/^\//, '')}`;

export const cabinet = 'Goisse-Lamal & Associés';
export const email = 'avocats@goisse-lamal.be';
export const tel = { txt: '081\u00a022\u00a085\u00a005', href: 'tel:+3281228505' };
export const telBxl = { txt: '02\u00a0243\u00a000\u00a000', href: 'tel:+3222430000' };
export const fax = '081\u00a022\u00a085\u00a026';
export const linkedin = 'https://fr.linkedin.com/company/goisse.lamal.mailleux-&-associ%C3%A9s';
export const namur = { rue: 'Rue Pépin\u00a026', ville: '5000 Namur', plan: 'https://www.google.com/maps/search/?api=1&query=Rue+P%C3%A9pin+26%2C+5000+Namur' };
export const bruxelles = { rue: 'Boulevard Lambermont 102/1', ville: '1030 Bruxelles', plan: 'https://www.google.com/maps/search/?api=1&query=Boulevard+Lambermont+102%2C+1030+Bruxelles' };

export const nav = [
  { href: 'qui-sommes-nous/', label: 'Le cabinet' },
  { href: 'avocats/', label: 'Avocats' },
  { href: 'nos-specialites/', label: 'Matières' },
  { href: 'honoraires/', label: 'Honoraires' },
  { href: 'nos-actualites/', label: 'Actualités' },
  { href: 'contact/', label: 'Contact' },
];

export interface Avocat {
  slug: string; prenom: string; nom: string; titre: string; serment: string; email: string;
  photo: string; w: number; h: number; pos: string; alt: string;
  bio: string[]; formation: string[]; aide: boolean;
}

export const avocats: Avocat[] = [
  { slug: 'avocat-maitre-gaetan-goisse', prenom: 'Gaëtan', nom: 'Goisse', titre: 'Avocat, fondateur du cabinet', serment: 'Serment en 1979', email: 'g.goisse@avocat.be',
    photo: 'gaetan-goisse', w: 1040, h: 853, pos: '50% 30%', alt: 'Me Gaëtan Goisse, de profil, en réunion',
    bio: ['Originaire de Tourinnes-Saint-Lambert et fils d’agriculteur, Gaëtan Goisse a fondé le cabinet en 1980. Il a prêté serment en 1979 et effectué son stage à Gembloux.', 'Il s’est tourné vers la matière rurale, en particulier le bail à ferme, qu’il enseigne aux Facultés agronomiques de Gembloux (Gembloux Agro-Bio Tech).'],
    formation: ['Études de droit aux Facultés Notre-Dame de la Paix à Namur, à Leuven et à Louvain-la-Neuve', 'Licence spéciale en notariat, Louvain-la-Neuve'], aide: false },
  { slug: 'avocat-maitre-vincent-lamal', prenom: 'Vincent', nom: 'Lamal', titre: 'Avocat associé', serment: 'Serment en 1999', email: 'v.lamal@avocat.be',
    photo: 'vincent-lamal', w: 1368, h: 1824, pos: '50% 25%', alt: 'Me Vincent Lamal assis dans un bureau',
    bio: ['Vincent Lamal a prêté serment en 1999 et effectué son stage au barreau de Namur au cabinet Goisse-Dupont.', 'Il se consacre notamment au droit pénal financier et au droit rural au sens large. Il s’est associé en 2005 avec Gaëtan Goisse.'],
    formation: ['Hoger Instituut voor Bedrijfsopleiding en Public Relation, Gand', 'Études de droit aux Facultés Notre-Dame de la Paix à Namur et à Louvain-la-Neuve'], aide: false },
  { slug: 'avocat-maitre-eleonore-goisse', prenom: 'Eléonore', nom: 'Goisse', titre: 'Avocate', serment: 'Serment le 22 avril 2022', email: 'eleonore.goisse@avocat.be',
    photo: 'eleonore-goisse', w: 1083, h: 1731, pos: '50% 22%', alt: 'Me Eléonore Goisse devant un mur de briques',
    bio: ['Eléonore Goisse a prêté serment au barreau de Namur le 22 avril 2022.', 'Au sein du cabinet, elle développe sous la supervision de Gaëtan Goisse et Vincent Lamal ses connaissances en droit rural, en droit familial et en liquidation.'],
    formation: ['Bachelier en droit et master en cours du soir, Université catholique de Louvain'], aide: true },
  { slug: 'avocat-maitre-ronan-goisse', prenom: 'Ronan', nom: 'Goisse', titre: 'Avocat', serment: 'Serment le 22 avril 2022', email: 'ronan.goisse@avocat.be',
    photo: 'ronan-goisse', w: 890, h: 1252, pos: '50% 22%', alt: 'Me Ronan Goisse devant un mur de briques',
    bio: ['Ronan Goisse a intégré le cabinet comme juriste avant de prêter serment au barreau de Namur le 22 avril 2022.', 'Il développe sous la supervision de Gaëtan Goisse et Vincent Lamal ses connaissances en droit rural, en droit des successions et en liquidation.'],
    formation: ['Bachelier en droit en cours du soir, université de Namur', 'Master en cours du soir, Université catholique de Louvain'], aide: true },
];

export interface Matiere { slug: string; nom: string; court: string; texte: string[]; liste: string[]; avocats: string[] }

const G = 'avocat-maitre-gaetan-goisse', V = 'avocat-maitre-vincent-lamal', E = 'avocat-maitre-eleonore-goisse', R = 'avocat-maitre-ronan-goisse';

export const matieres: Matiere[] = [
  { slug: 'avocat-bail-a-ferme-namur', nom: 'Bail à ferme', court: 'De la constitution du bail à sa résiliation.',
    texte: ['Le fondateur du cabinet, issu du milieu agricole, a été sensible dès le départ de sa carrière aux problèmes qu’un agriculteur peut rencontrer, parmi lesquels la pérennité de son bail à ferme.', 'Régler un problème de bail à ferme, c’est aussi gérer ce qui l’accompagne\u00a0: implications fiscales, successorales, patrimoniales et administratives.'],
    liste: ['Constitution et résiliation du bail', 'Préavis de congé', 'Droit de préemption', 'Cessions privilégiées', 'Fermage', 'Primes et subsides', 'Occupations précaires et commodat', 'Mise en société de l’exploitation agricole et implications fiscales'], avocats: [G, V, E] },
  { slug: 'avocat-droit-rural', nom: 'Droit rural', court: 'Terres, forêts, bâtiments et exploitations.',
    texte: ['Le cabinet est axé sur la ruralité\u00a0: problèmes liés aux terres, aux forêts et aux bâtiments agricoles, du droit de chasse à l’aménagement foncier, en passant par les permis d’environnement et la défense des agriculteurs face à l’AFSCA.', 'Ces matières recoupent le droit réel immobilier.'],
    liste: ['Droit forestier', 'Droit de la chasse (dégâts de gibiers, responsabilité)', 'Aménagement foncier', 'Permis d’environnement (porcherie, poulailler, étable)', 'AFSCA et bien-être animal', 'Bornage', 'Servitude', 'Action en réintégrande', 'Action possessoire'], avocats: [G, V, E, R] },
  { slug: 'avocat-planification-patrimoniale-et-successorale', nom: 'Planification patrimoniale et successorale', court: 'Organiser son patrimoine et sa succession.',
    texte: ['Planifier à la fois l’organisation de son patrimoine et de sa succession peut permettre à ses enfants d’économiser des impôts et de prévenir les conflits entre eux. Le cabinet y a été sensibilisé par le souhait des agriculteurs d’assurer la continuité de leur exploitation et celui des propriétaires terriens de maintenir leurs propriétés rurales en un seul bloc.', 'De nombreuses techniques juridiques existent, mais elles demandent souvent un étalement dans le temps.'],
    liste: ['Organisation successorale', 'Passage en société des exploitations agricoles', 'Transformation des anciennes sociétés agricoles', 'Contrats d’association', 'Donations', 'Restructuration du patrimoine', 'Liquidation des régimes matrimoniaux et des successions en phase contentieuse'], avocats: [G] },
  { slug: 'avocat-droit-reel-immobilier', nom: 'Droit réel immobilier', court: 'Propriété, mitoyenneté, voisinage.',
    texte: ['La multiplication des habitats rend plus fréquents les troubles de voisinage et les questions de mitoyenneté, de bornage ou de servitude. Les habitats groupés et les copropriétés se multiplient, avec des solutions cherchées du côté des droits d’emphytéose et de superficie.', 'Intervenant très souvent dans le domaine rural, le cabinet traite les différentes matières du droit réel immobilier.'],
    liste: ['Propriété', 'Copropriété', 'Usufruit', 'Servitude', 'Superficie et emphytéose', 'Hypothèque', 'Bornage', 'Mitoyenneté', 'Trouble de voisinage', 'Action possessoire', 'Action en revendication de propriété'], avocats: [G, E] },
  { slug: 'avocat-droit-civil', nom: 'Droit civil', court: 'Contrats, baux, responsabilité.',
    texte: ['Le droit civil régit toutes les sphères de la vie quotidienne, de l’achat de son pain à la vente de sa maison. Nous passons tous les jours des contrats, même verbaux, et notre responsabilité peut à tout moment être mise en cause.'],
    liste: ['Contrats de vente ou de services\u00a0: rédaction, analyse des clauses, action en exécution ou en résolution, vices cachés', 'Baux privés et commerciaux\u00a0: rédaction, conseils aux bailleurs et locataires, contentieux locatif', 'Responsabilité contractuelle ou extracontractuelle\u00a0: roulage, fait des enfants, des animaux, du commettant, des choses'], avocats: [G, V] },
  { slug: 'avocat-droit-familial', nom: 'Droit familial', court: 'Contrat de mariage, divorce, filiation.',
    texte: ['La notion de famille s’est diversifiée et les législations ont changé à de multiples reprises, en matière de filiation, de régimes matrimoniaux et de divorce.', 'Le cabinet conseille et assiste en matière de filiation ou d’adoption, de contrat de mariage et de procédure en divorce jusqu’à la liquidation du régime matrimonial.'],
    liste: ['Régimes matrimoniaux\u00a0: régime légal (communauté réduite aux acquêts) et séparation de biens', 'Divorce par consentement mutuel ou pour désunion irrémédiable', 'Liquidation du régime matrimonial', 'Filiation et adoption'], avocats: [G, E] },
  { slug: 'avocat-droit-penal', nom: 'Droit pénal', court: 'Affaires, finances, environnement, AFSCA.',
    texte: ['Le procès pénal peut aboutir à une privation de liberté. La matière touche aux droits et libertés.', 'Le cabinet ne prétend pas traiter toutes les matières du droit pénal\u00a0; il intervient notamment en droit pénal des affaires et en droit pénal financier, pour les infractions environnementales et face à l’AFSCA.'],
    liste: ['Droit pénal des affaires', 'Droit pénal financier', 'Infractions environnementales', 'Poursuites liées à l’AFSCA (exploitants et fabricants)'], avocats: [G, V] },
];

export const avocat = (slug: string) => avocats.find((a) => a.slug === slug)!;
export const matieresDe = (slug: string) => matieres.filter((m) => m.avocats.includes(slug));

export const actualites = [
  ['2020-04-24', '24 avril 2020', 'Le nouveau décret détricote les droits des agriculteurs (entretien avec Gaëtan Goisse, magazine Tchak)', 'le-nouveau-decret-detricote-les-droits-des-agriculteurs'],
  ['2020-04-21', '21 avril 2020', 'Obligations environnementales\u00a0: doit-on s’inspirer de la législation française\u00a0?', 'obligations-reelles-environnementales-doit-on-sinspirer-de-la-legislation-francaise'],
  ['2020-04-21', '21 avril 2020', 'Permis de construire\u00a0: les exceptions en Wallonie', 'permis-de-construire-les-exceptions-en-wallonie'],
  ['2020-04-21', '21 avril 2020', 'Servitude apparente\u00a0: quoi de neuf\u00a0?', 'servitude-apparente-quoi-de-neuf'],
  ['2020-03-06', '6 mars 2020', 'Criminalité environnementale', 'criminalite-environnementale'],
  ['2020-03-04', '4 mars 2020', 'La nouvelle réforme du bail\u00a0: un plus pour les propriétaires\u00a0?', 'la-nouvelle-refomr-du-bail-un-plus-pour-les-proprietaires'],
  ['2020-03-04', '4 mars 2020', 'La vente publique', 'la-vente-publique'],
].map(([iso, date, titre, slug]) => ({ iso, date, titre, url: `https://www.goisse-lamal.be/actualites/${slug}/` }));
