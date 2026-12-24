// Contenu : data/avocats/evrard-avocat/ (donnees.json, dossier.md, textes du site actuel). Rien d'autre.
export interface Adresse { libelle: string; rue: string; cp: string; commune: string }

export const site = {
  cabinet: {
    nom: 'Avocats Evrard',
    avocat: 'Maître Olivier Evrard',
    accroche: 'Droit de la circulation routière et indemnisation des victimes',
    presentation:
      'Maître Olivier Evrard exerce au quotidien le droit de la circulation routière et l’indemnisation des victimes. Dans ces matières, le titre de spécialiste lui a été reconnu.',
    adresses: [
      { libelle: 'Cabinet principal', rue: 'Mianoye 11', cp: '5330', commune: 'Assesse' },
      { libelle: 'Cabinet de Namur', rue: 'Rue de Bruxelles 57', cp: '5000', commune: 'Namur' },
    ] as Adresse[],
    telephone: '+32 83 611 081',
    mobile: '+32 479 576 570',
    email: 'o.evrard@evrard-namur.be',
    horaires: [
      { jours: 'Du lundi au vendredi', heures: '08h30 à 18h30' },
      { jours: 'Samedi et dimanche', heures: 'Fermé' },
    ],
  },
  avocat: {
    nom: 'Olivier Evrard',
    titre: 'Avocat',
    specialiste: 'Titre de spécialiste en droit de la circulation routière et réparation du dommage',
    formation: 'Certificat en droit des assurances, Université catholique de Louvain (2019)',
    ordre: 'Selon la Banque-Carrefour des Entreprises : avocat reconnu par l’Ordre des barreaux francophones et germanophone depuis le 01/10/2004.',
  },
  tribunaux:
    'Le cabinet conseille ses clients et les représente devant les tribunaux de Wallonie et de Bruxelles. Pour les dossiers en Flandre, il sollicite leur renvoi devant le tribunal francophone le plus proche et travaille avec des cabinets flamands expérimentés.',
  public: 'Les services s’adressent aux particuliers comme aux professionnels.',
  relation: [
    'Le cabinet examine votre dossier avant de vous recevoir en consultation.',
    'À chaque étape, vous êtes tenu informé de l’évolution de votre dossier.',
  ],
  protection:
    'La personne poursuivie dispose le plus souvent d’une assurance protection juridique (défense en justice), même si elle n’a pas souscrit elle-même le contrat. Elle permet de faire appel à l’avocat de son choix, dont l’intervention est prise en charge par l’assureur selon le contrat.',
  etapesVictime: [
    { titre: 'Premier contact', texte: 'Information et conseils : les premières explications sur les termes et les étapes de l’indemnisation.' },
    { titre: 'Expertise médicale', texte: 'Le cabinet reste à vos côtés tout au long de vos rencontres avec les médecins.' },
    { titre: 'Note d’indemnisation', texte: 'La préparation de la demande d’indemnisation.' },
    { titre: 'Assurances', texte: 'La discussion avec les assurances.' },
    { titre: 'Tribunal', texte: 'Une procédure judiciaire devant le tribunal à défaut de règlement amiable.' },
  ],
  articles: [
    { titre: 'L’indemnisation des cyclistes en cas d’accident de circulation routière', url: 'https://www.victime-accident.be/page/indemnisation-cycliste-accident-circulation-routiere-droit-automatique-wallonie.html' },
    { titre: 'La déclaration de personne lésée en matière de circulation routière', url: 'https://www.victime-accident.be/page/declaration-personne-lesee-circulation-routiere-accident-droits-wallonie.html' },
    { titre: 'Accidents consécutifs à un vice de la voirie en Wallonie : qui est responsable ?', url: 'https://www.victime-accident.be/page/accident-vice-voirie-route-responsabilite-dommage-materiel-prejudice-corporel-avocat-wallonie.html' },
  ],
  mentions: {
    deontologie_url: 'https://avocats.be',
  },
};

export type Groupe = 'infractions' | 'victimes' | 'autres';
export interface Matiere { id: string; nom: string; groupe: Groupe; texte: string[]; points: string[] }

export const matieres: Matiere[] = [
  { id: 'convocation', nom: 'Infractions à la circulation routière', groupe: 'infractions', texte: ['Le cabinet vérifie si l’infraction qui vous est reprochée est établie et vous défend devant le tribunal de police.', 'Se laisser condamner par défaut entraîne généralement une sanction plus lourde que si vous comparaissez ou vous faites représenter par un avocat.'], points: ['Convocation devant le tribunal de police', 'Audition policière', 'Perception immédiate ou demande de renseignements'] },
  { id: 'vitesse', nom: 'Excès de vitesse', groupe: 'infractions', texte: ['En Belgique, l’excès de vitesse est constaté sur la base d’une vitesse mesurée, mais sanctionné en tenant compte d’une vitesse corrigée.', 'La déchéance du droit de conduire et l’amende ne sont pas les seules issues : des alternatives existent.'], points: [] },
  { id: 'alcool', nom: 'Alcool au volant', groupe: 'infractions', texte: ['Le cabinet vérifie que les formes ont été respectées et envisage avec vous votre défense devant le tribunal de police.', 'Si vous causez un accident en état d’ivresse, votre propre assureur peut se retourner contre vous pour vous réclamer tout ou partie de ce qu’il a payé aux victimes.'], points: ['Alcoolémie', 'Ivresse au volant'] },
  { id: 'fuite', nom: 'Délit de fuite', groupe: 'infractions', texte: ['Le cabinet vous écoute sur les circonstances et vérifie si les conditions de l’infraction sont réunies.', 'Les délits de fuite avec blessures ou décès sont sanctionnés plus lourdement.'], points: [] },
  { id: 'assurance', nom: 'Défaut d’assurance', groupe: 'infractions', texte: ['Le cabinet vous informe sur les peines qui peuvent être prononcées et vous défend devant le tribunal de police.', 'Depuis 2018, une condamnation pour défaut d’assurance peut être aggravée en cas d’antécédents judiciaires.'], points: [] },
  { id: 'controle-technique', nom: 'Contrôle technique et immatriculation', groupe: 'infractions', texte: ['Le cabinet répond à vos questions et assure votre défense devant les tribunaux.', 'Certaines circonstances peuvent donner lieu à un acquittement.'], points: [] },
  { id: 'victimes', nom: 'Victimes d’accidents de la circulation', groupe: 'victimes', texte: ['Le cabinet vous accompagne à travers les étapes de l’indemnisation, pour des dommages matériels comme pour des préjudices corporels.'], points: [] },
  { id: 'materiel', nom: 'Accident avec dommages matériels', groupe: 'victimes', texte: ['L’indemnisation porte sur le coût des réparations ou sur la valeur du véhicule, et tient compte de son indisponibilité et des accessoires endommagés.', 'Si les assureurs n’ont pas pu régler le sinistre, la victime doit démontrer la responsabilité de l’autre conducteur.'], points: [] },
  { id: 'blesse', nom: 'Accident avec blessé', groupe: 'victimes', texte: ['Le conducteur blessé doit démontrer la responsabilité d’un tiers pour être indemnisé.', 'Les piétons, les cyclistes et les passagers bénéficient d’une indemnisation automatique de leurs préjudices corporels, sans qu’une responsabilité doive être démontrée.'], points: [] },
  { id: 'mortel', nom: 'Accident mortel', groupe: 'victimes', texte: ['Les proches ont le droit de réclamer l’indemnisation du préjudice moral et des avantages que la personne décédée leur apportait.', 'Lorsque le deuil devient pathologique, l’intervention de médecins experts est nécessaire.'], points: [] },
  { id: 'assureur', nom: 'Litige avec votre assureur', groupe: 'autres', texte: ['L’assureur peut refuser d’intervenir en invoquant une exclusion ou une déchéance alors que vous pensiez être couvert. Lorsque ce refus n’est pas fondé, il faut faire valoir vos droits.'], points: ['Désaccord avec l’assureur auto ou protection juridique', 'Vérification de l’indemnité proposée par l’assurance', 'Action récursoire de l’assureur auto'] },
  { id: 'creances', nom: 'Récupération de créances impayées', groupe: 'autres', texte: ['Que votre débiteur soit un professionnel ou un consommateur, le cabinet propose plusieurs démarches selon vos besoins.', 'Si les démarches amiables restent sans réponse, des alternatives à la procédure judiciaire existent.'], points: ['Retard de paiement de clients d’une entreprise'] },
];

export const matiereDe = (id: string) => matieres.find((m) => m.id === id)!;

export interface Message { slug: string; lignes: [string, string, string]; matiere: string; situation: string }
export const messages: Message[] = [
  { slug: 'tribunal-de-police', lignes: ['Convoqué', 'au tribunal', 'de police ?'], matiere: 'convocation', situation: 'Vous êtes convoqué devant le tribunal de police.' },
  { slug: 'exces-de-vitesse', lignes: ['Excès', 'de vitesse', 'reproché ?'], matiere: 'vitesse', situation: 'Un excès de vitesse vous est reproché.' },
  { slug: 'alcool-au-volant', lignes: ['Contrôlé', 'positif', 'à l’alcool ?'], matiere: 'alcool', situation: 'Une alcoolémie ou une ivresse au volant vous est reprochée.' },
  { slug: 'delit-de-fuite', lignes: ['Accusé', 'd’un délit', 'de fuite ?'], matiere: 'fuite', situation: 'Un délit de fuite vous est reproché.' },
  { slug: 'victime-d-un-accident', lignes: ['Victime', 'd’un', 'accident ?'], matiere: 'victimes', situation: 'Vous êtes victime d’un accident de la circulation.' },
  { slug: 'accident-avec-blesse', lignes: ['Blessé', 'dans un', 'accident ?'], matiere: 'blesse', situation: 'Vous avez été blessé dans un accident de la circulation.' },
  { slug: 'accident-mortel', lignes: ['Un proche', 'est mort', 'sur la route ?'], matiere: 'mortel', situation: 'Un proche est décédé dans un accident de la circulation.' },
  { slug: 'litige-assureur', lignes: ['Votre', 'assureur', 'refuse ?'], matiere: 'assureur', situation: 'Votre assureur refuse d’intervenir ou vous contestez l’indemnité proposée.' },
  { slug: 'creances-impayees', lignes: ['Des factures', 'restées', 'impayées ?'], matiere: 'creances', situation: 'Des clients tardent à vous payer.' },
];

export const description = 'Avocats Evrard, à Assesse et à Namur : Maître Olivier Evrard, droit de la circulation routière, défense au tribunal de police et indemnisation des victimes.';
export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/namur-nuit.webp': { largeur: 1600, hauteur: 640 },
  'photos/route.webp': { largeur: 1600, hauteur: 960 },
  'photos/casque-velo.webp': { largeur: 1600, hauteur: 960 },
  'photos/vehicule.webp': { largeur: 1600, hauteur: 960 },
  'photos/logo-clair.png': { largeur: 480, hauteur: 111 },
};
export const enLocal = (tel: string) => tel.replace(/^\+32\s?/, '0');
export const telAffiche = () => enLocal(site.cabinet.telephone);
export const telHref = (t: string = site.cabinet.telephone) => `tel:${t.replace(/[^+\d]/g, '')}`;
export const adresseLigne = (a: Adresse = site.cabinet.adresses[0]) => `${a.rue}, ${a.cp} ${a.commune}`;
export const horairesLigne = () => 'Du lundi au vendredi, de 08h30 à 18h30';
