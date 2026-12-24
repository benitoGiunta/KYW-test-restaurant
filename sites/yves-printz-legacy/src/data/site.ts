// Source : data/avocats/yves-printz/{donnees.json,dossier.md,site-actuel/textes}. Rien d'ajouté.
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p.replace(/^\//, '');

export const cabinet = {
  nom: 'Cabinet d’avocat Yves Printz',
  avocat: 'Yves Printz',
  rue: '57 rue Patenier',
  ville: '5000 Namur (Salzinnes)',
  tel: '081 73 82 79',
  telHref: 'tel:+3281738279',
  mail: 'y.printz@avocat.be',
  linkedin: 'https://www.linkedin.com/in/yvesprintz/',
  bce: '0735.520.118',
  tva: 'BE 0735 520 118',
  baseline: 'Un cabinet namurois à visage humain qui place l’écoute, le contact personnel et l’intérêt du client au centre de la relation.',
  conditions: 'https://uploads-ssl.webflow.com/5fd9e682699937d38451b9c4/6177b0c02a6e1a5474d9fafb_conditions%20g%C3%A9n%C3%A9rales%20d%27intervention%20.pdf',
};

export const nav = [
  { href: 'nos-valeurs/', label: 'Valeurs' },
  { href: 'nos-activites/', label: 'Activités' },
  { href: 'nos-avocats/', label: 'Avocat' },
  { href: 'nos-honoraires/', label: 'Honoraires' },
  { href: 'contact/', label: 'Contact' },
];

export const matieres = [
  { id: 'civil', nom: 'Droit civil',
    texte: 'Le droit civil concerne la prévention ou la résolution des conflits entre particuliers. Le cabinet peut vous aider à rédiger vos contrats, à traiter les conséquences d’une mauvaise exécution de la convention par votre partenaire, et dans vos problèmes de voisinage, de bail, de colocation, de copropriété ou de relations difficiles entre propriétaire et locataire.',
    situations: ['Rédaction de contrat', 'Rupture de contrats', 'Bail et location', 'Copropriété', 'Troubles de voisinage', 'Conflits entre particuliers'] },
  { id: 'famille', nom: 'Droit de la famille',
    texte: 'Vous devez faire face à une séparation et au partage de vos biens communs. Vous avez perdu un proche et le règlement de la succession avec vos cohéritiers s’annonce difficile. Vous espérez un hébergement égalitaire pour votre ou vos enfants. Le cabinet répond à ces questions et à d’autres, et vous accompagne dans cette période douloureuse.',
    situations: ['Divorce', 'Séparation', 'Succession', 'Filiation', 'Tutelle', 'Pension alimentaire'] },
  { id: 'responsabilite', nom: 'Responsabilité civile et pénale',
    texte: 'La vie en société comporte des risques. Un particulier peut intenter une action parce qu’il estime que votre comportement n’est pas celui d’une personne prudente et raisonnable. La société, par le procureur du Roi, peut vous citer devant le tribunal de police ou le tribunal correctionnel. Le cabinet vous épaule dans ces situations angoissantes. Si vous êtes victime, il peut faire valoir votre préjudice.',
    situations: ['Préjudice corporel', 'Préjudice matériel', 'Dommage subi', 'Assurances', 'Contravention', 'Délits et crimes', 'Défense pénale'] },
  { id: 'commercial', nom: 'Droit commercial',
    texte: 'Le droit commercial concerne les relations entre entreprises au sens large (contrats de vente, de fourniture, de franchise), les conflits entre actionnaires et les difficultés financières d’une société : réorganisation judiciaire, faillite, assignation par un créancier qui veut récupérer ses factures, intérêts et clause pénale. Le cabinet vous accompagne dans vos décisions.',
    situations: ['Droit des sociétés', 'Liquidation et faillite', 'Recouvrement de créances', 'Droit bancaire', 'Litige entre actionnaires', 'Cession de parts sociales'] },
  { id: 'administratif', nom: 'Droit administratif',
    texte: 'Le droit administratif est l’ensemble des règles, distinctes du droit privé, qui déterminent l’organisation et le fonctionnement de l’administration. Le cabinet vous guide dans les relations entre la puissance publique ou des institutions, comme les universités, et les administrés.',
    situations: ['Conflit avec l’administration', 'Marchés publics', 'Urbanisme', 'Partenariat public-privé', 'Responsabilité des autorités publiques', 'Refus de nomination', 'Subventions'] },
  { id: 'social', nom: 'Droit social et fiscal',
    texte: 'Licenciement, conflit, indemnités contestées, mésentente ou mauvaise exécution du travail peuvent émailler le parcours d’un salarié dans l’entreprise. Il arrive aussi que l’administration fiscale ne saisisse pas la complexité de votre activité professionnelle, la réalité de vos charges ou la construction juridique mise en place. Le cabinet intervient dans ces situations.',
    situations: ['Contrat de travail', 'Licenciement', 'Gestion des licenciements', 'Conflit d’ordre professionnel', 'Impôts', 'Charges professionnelles', 'Fixation des revenus professionnels'] },
];

export const valeurs = [
  { titre: 'Écoute et disponibilité', texte: 'Le cabinet privilégie un contact direct et personnalisé. Son premier objectif est de vous écouter et de vous comprendre, puis de vous donner les conseils et l’accompagnement juridique adaptés à votre situation.' },
  { titre: 'Visage humain', texte: 'Par choix, la structure est légère et proche du justiciable. Quelles que soient la nature, l’importance et les enjeux de votre dossier, il est défendu avec la même conviction et la même énergie.' },
  { titre: 'Un cabinet « artisan »', texte: 'Le cabinet contrôle sa taille, ses frais d’exploitation et ses champs d’action, et limite les coûts non essentiels. L’avocat que vous avez choisi sera toujours celui qui s’occupera de votre dossier.' },
  { titre: 'Dévoués à notre vocation', texte: 'Les années d’activité ne font qu’augmenter la passion du métier. La volonté du cabinet est de servir vos intérêts, avec les conseils et l’aide que votre dossier demande.' },
];

export const parcours = [
  { annee: '1986', texte: 'Licence en droit, Université catholique de Louvain' },
  { annee: '1987', texte: 'Licence en droit et économie des assurances, Université libre de Bruxelles' },
  { annee: '1987', texte: 'Inscription au barreau de Namur' },
  { annee: '1990 à 1994', texte: 'Assistant-chercheur à l’Institut d’Informatique et à la Faculté de droit de l’Université de Namur, en droit des nouvelles technologies et droit de la santé (cellule de Technology Assessment)' },
  { annee: 'Depuis 2016', texte: 'Professeur de procédure civile dans la formation des avocats stagiaires' },
];

export const mandats = [
  'Trésorier adjoint et membre du Conseil de l’Ordre du barreau de Namur',
  'Administrateur de la Caisse de prévoyance des avocats et des huissiers de justice',
  'Membre de la Commission « droit et pratiques judiciaires » et de la Commission des finances de l’Ordre des barreaux francophones et germanophone',
  'Membre du Rotary International, ancien président du club Rotary Namur Val mosan',
];
