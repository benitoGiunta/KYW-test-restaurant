/* Faits : data/avocats/lydie-potelle/donnees.json et dossier.md (site du cabinet, annuaire, BCE). */
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p.replace(/^\//, '');

export const nom = 'Lydie Potelle';
export const tel = { txt: '081 25 75 97', href: 'tel:+3281257597' };
export const email = 'contact@lydiepotelle.be';
export const adresses = [
  { libelle: 'Cabinet principal', rue: 'Rue Galliot 15, boîte 5', cp: '5000', commune: 'Namur' },
  { libelle: 'Cabinet secondaire', rue: 'Chaussée de Couvin 50b', cp: '6460', commune: 'Chimay' },
];
export const carte = (a: (typeof adresses)[number]) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${a.rue.replace(', boîte 5', '')}, ${a.cp} ${a.commune}`);
export const liens = {
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};
export const nav = [
  { href: '', txt: 'Accueil' },
  { href: 'a-propos/', txt: 'À propos' },
  { href: 'domaines-dexpertise/', txt: 'Matières' },
  { href: 'faqs/', txt: 'Questions' },
  { href: 'contact/', txt: 'Contact' },
];
export const misEnGarde =
  'N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.';
export const premiereConsultation =
  'Lors de la première consultation, nous discutons de votre problème juridique. Vous me fournissez des informations et je vous poserai des questions pour mieux comprendre votre situation.';

export const faq = [
  { q: 'Comment me contacter ?', r: `Par e-mail à ${email} et par téléphone au ${tel.txt}.` },
  { q: 'Comment se passe la première consultation ?', r: premiereConsultation },
  { q: 'Ce que je vous confie reste-t-il confidentiel ?', r: 'La relation avocat-client est protégée par le secret professionnel. Toutes les informations que vous partagez avec moi sont confidentielles et ne peuvent pas être divulguées sans votre consentement, sauf dans des circonstances très spécifiques prévues par la loi.' },
  { q: 'Combien coûte une consultation ?', r: 'Le coût peut varier en fonction de la complexité de votre problème juridique, du temps nécessaire à sa résolution, et des honoraires.' },
  { q: 'Combien de temps faut-il pour résoudre un litige ?', r: 'La durée de résolution d’un litige dépend de nombreux facteurs, notamment la complexité de l’affaire, la juridiction, et la coopération des parties.' },
];

export type Matiere = {
  slug: string; nom: string; court: string; resume: string; intro: string;
  cas: string[]; parties: { titre: string; texte: string; points?: string[] }[];
};
export const matieres: Matiere[] = [
  {
    slug: 'droit-circulation-routiere', nom: 'Droit de la circulation routière', court: 'Circulation routière',
    resume: 'Infractions au code de la route, indemnisation des victimes et procédures devant le tribunal de police.',
    intro: 'Cette matière couvre les infractions au code de la route, l’indemnisation des victimes et les procédures devant le tribunal de police.',
    cas: ['Infractions au code de la route', 'Déchéance du droit de conduire', 'Indemnisation des victimes d’accidents de la route', 'Procédure devant le tribunal de police'],
    parties: [
      { titre: 'Défense pénale devant le tribunal de police', texte: 'J’examine attentivement le dossier répressif (auditions, constatations par les services de police) et les circonstances de l’infraction.', points: ['Analyser le dossier répressif et les préventions à votre charge', 'Pointer les éventuels vices de procédure', 'Rechercher des informations ou pièces en votre faveur : témoins, vidéos de surveillance, prise de sang, situation professionnelle et familiale, circonstances de fait, casier judiciaire'] },
      { titre: 'Infractions au code de la route', texte: 'Excès de vitesse, non-respect du feu rouge, conduite sous l’influence d’alcool ou de drogues, usage du téléphone au volant, délit de fuite. Je peux également vous guider concernant les démarches à réaliser à la suite d’un jugement de condamnation.' },
      { titre: 'Indemnisation des victimes', texte: 'J’évalue votre situation, je détermine les responsabilités dans l’accident et je négocie avec les compagnies d’assurance. En cas de désaccord avec les assureurs, je peux entamer des poursuites judiciaires.' },
      { titre: 'Décès d’un proche dans un accident de la route', texte: 'Je peux aider la famille à obtenir notamment une indemnisation de son dommage moral.' },
    ],
  },
  {
    slug: 'reparation-du-dommage', nom: 'Réparation du dommage', court: 'Réparation du dommage',
    resume: 'Indemnisation des dommages corporels et matériels, accident en droit commun ou accident du travail.',
    intro: 'Mon rôle consiste à vous assister dans l’obtention d’une indemnisation appropriée, notamment pour les dommages corporels et les dommages matériels, résultant d’un accident en droit commun ou d’un accident du travail.',
    cas: ['Dommage corporel', 'Dommage matériel', 'Expertises médicales ou techniques', 'Accident du travail', 'Refus d’un assureur en cas d’invalidité'],
    parties: [
      { titre: 'Dommage corporel', texte: 'Je m’efforce de recueillir des preuves solides, d’évaluer l’étendue de vos dommages et de négocier avec les parties responsables. Si nécessaire, je vous représente devant les tribunaux.' },
      { titre: 'Dommage matériel', texte: 'Véhicules, bâtiments, mobilier ou autres biens : j’évalue l’étendue des dégâts, je réunis les éléments du dossier, je négocie avec les parties responsables et, si nécessaire, je représente votre cas devant les tribunaux.' },
      { titre: 'Expertises médicales ou techniques', texte: 'Je peux vous guider dans la demande d’expertises : choix des experts, coordination des évaluations et utilisation de leurs résultats dans votre dossier.' },
      { titre: 'Accident du travail', texte: 'J’évalue votre cas et je communique avec votre employeur ; si nécessaire, je représente votre cas devant les tribunaux.' },
      { titre: 'Assurance invalidité', texte: 'Lorsque l’assureur refuse de verser l’indemnisation prévue au contrat, j’examine les termes de celui-ci, je réunis les éléments du dossier et je négocie avec l’assureur ; si nécessaire, je vous représente devant les tribunaux.' },
    ],
  },
  {
    slug: 'droit-responsabilite', nom: 'Droit de la responsabilité', court: 'Responsabilité',
    resume: 'Enquêter, analyser les preuves et établir qui est responsable : accidents, construction, responsabilité médicale.',
    intro: 'Mon rôle consiste à enquêter, analyser les preuves et établir qui est responsable dans des situations diverses, comme les accidents, les affaires de construction ou les cas de responsabilité médicale.',
    cas: ['Accidents de la route, du travail ou domestiques', 'Accidents avec un animal, chutes', 'Construction', 'Responsabilité médicale', 'Responsabilité professionnelle'],
    parties: [
      { titre: 'Accidents', texte: 'Enquêter sur les circonstances, déterminer la responsabilité de chaque partie et négocier avec les compagnies d’assurance ; si une action en justice est nécessaire, vous représenter devant le tribunal.' },
      { titre: 'Responsabilité pour faute ou sans faute', texte: 'La responsabilité pour faute repose sur une négligence ou un comportement fautif. Dans certains cas prévus par la loi, une personne peut être tenue responsable même sans faute prouvée. J’analyse les circonstances pour déterminer le cadre qui s’applique.' },
      { titre: 'Construction', texte: 'Élaboration de contrats et représentation en cas de litige, notamment pour identifier les parties responsables de malfaçons. Je guide propriétaires, entrepreneurs, concepteurs et sous-traitants.' },
      { titre: 'Responsabilité médicale', texte: 'Examiner les circonstances de fait, recueillir les preuves médicales pertinentes et évaluer si des erreurs médicales ont été commises.' },
      { titre: 'Responsabilité professionnelle', texte: 'Examiner les circonstances et les contrats, puis agir en réparation du dommage subi ou, au contraire, défendre le professionnel dont la responsabilité est mise en cause.' },
    ],
  },
  {
    slug: 'droit-assurances', nom: 'Droit des assurances', court: 'Assurances',
    resume: 'RC auto, RC exploitation, RC vie privée et familiale, assurance incendie, protection juridique.',
    intro: 'Mon rôle est de vous aider à comprendre et à gérer la RC auto, la RC exploitation pour les entreprises, la RC vie privée et familiale, ou encore l’assurance incendie.',
    cas: ['RC auto et dégâts matériels', 'RC exploitation', 'RC immeuble', 'RC vie privée et familiale', 'Assurance incendie', 'Protection juridique'],
    parties: [
      { titre: 'RC auto et dégâts matériels', texte: 'Que vous soyez victime ou responsable, je vous guide de la déclaration de sinistre à l’indemnisation, notamment lorsque la responsabilité n’est pas claire ou lorsque la compagnie d’assurance refuse de payer.' },
      { titre: 'RC exploitation', texte: 'La responsabilité civile exploitation concerne les dommages causés à des tiers par une entreprise dans le cadre de son activité. Je peux vous aider à prévenir les risques et vous représenter en cas de litige.' },
      { titre: 'RC immeuble', texte: 'La RC immeuble englobe la responsabilité légale du propriétaire ou du gestionnaire en cas de dommages corporels ou matériels survenant dans ou autour de la propriété. En cas de contentieux, il est souvent nécessaire de négocier avec l’assureur.' },
      { titre: 'RC vie privée et familiale', texte: 'Je vous accompagne et vous conseille pour comprendre vos obligations et droits en matière de responsabilité civile dans votre vie personnelle.' },
      { titre: 'Assurance incendie', texte: 'J’examine les termes de votre contrat d’assurance, j’évalue la couverture dont vous disposez et je vous informe sur les démarches à suivre pour demander une indemnisation.' },
      { titre: 'Protection juridique', texte: 'L’assurance protection juridique, ou « défense en justice », aide à faire face aux coûts d’une procédure, selon les termes du contrat. J’analyse votre situation et les options à votre disposition.' },
    ],
  },
];
