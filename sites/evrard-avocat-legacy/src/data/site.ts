// Source unique des faits : data/avocats/evrard-avocat/{donnees.json,dossier.md}
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const tel = { affiche: '+32 83 611 081', href: 'tel:+3283611081' };
export const gsm = { affiche: '+32 479 576 570', href: 'tel:+32479576570' };
export const email = 'o.evrard@evrard-namur.be';
export const lieux = [
  { nom: 'Assesse', role: 'Cabinet principal', rue: 'Mianoye 11', ville: '5330 Assesse' },
  { nom: 'Namur', role: 'Cabinet secondaire', rue: 'Rue de Bruxelles 57', ville: '5000 Namur' },
];
export const horaires = [
  { jours: 'Lundi au vendredi', heures: '8:30 à 18:30', ferme: false },
  { jours: 'Samedi et dimanche', heures: 'Fermé', ferme: true },
];
export const carte = (l: { rue: string; ville: string }) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${l.rue}, ${l.ville}, Belgique`)}`;

export const infractions = [
  { id: 'exces-de-vitesse', ligne: 'Vitesse corrigée et alternatives à la condamnation.', nom: 'Excès de vitesse', court: 'Nous répondons à vos questions et assurons votre défense devant le tribunal de police.', detail: 'En Belgique, l’excès de vitesse est constaté sur la base d’une vitesse mesurée, mais sanctionné d’après une vitesse corrigée. Des alternatives à la condamnation existent.' },
  { id: 'alcool-au-volant', ligne: 'Respect des formes et stratégie de défense.', nom: 'Alcool au volant', court: 'Nous vérifions que les formes ont été respectées et envisageons avec vous votre défense devant le tribunal de police.', detail: 'Alcoolémie et ivresse peuvent entraîner des sanctions pénales et des conséquences civiles. Si vous causez un accident en état d’ivresse ou dans un état analogue, votre propre assureur peut vous réclamer tout ou partie de ce qu’il a payé aux victimes.' },
  { id: 'delit-de-fuite', ligne: 'Circonstances et conditions de l’infraction.', nom: 'Délit de fuite', court: 'Nous vous écoutons sur les circonstances et vérifions si les conditions de l’infraction sont réunies.', detail: 'L’intention d’échapper aux constatations utiles est parfois délicate à apprécier. Lorsque vous n’aviez pas cette intention, il est important d’en expliquer les circonstances au tribunal.' },
  { id: 'defaut-assurance', ligne: 'Peines encourues et défense.', nom: 'Défaut d’assurance', court: 'Nous vous informons sur les peines qui peuvent être prononcées et vous défendons devant le tribunal de police.', detail: 'La sanction dépend des circonstances et peut être aggravée en cas d’antécédents judiciaires. Certaines circonstances peuvent néanmoins mener à un acquittement.' },
  { id: 'controle-technique', ligne: 'Vos questions et votre défense.', nom: 'Contrôle technique et immatriculation', court: 'Nous répondons à vos questions et assurons votre défense devant les tribunaux.', detail: 'Les sanctions dépendent des circonstances. Certaines circonstances peuvent néanmoins mener à un acquittement.' },
];
export const situations = ['Une convocation devant le tribunal de police', 'Une audition policière', 'Une perception immédiate ou une demande de renseignements'];
export const parcours = [
  { titre: 'Premier contact', texte: 'Nous vous expliquons les termes et les étapes du processus d’indemnisation.' },
  { titre: 'Assistance à l’expertise médicale', texte: 'Nous vous assistons lors de vos rencontres avec les médecins.' },
  { titre: 'Note d’indemnisation', texte: 'Nous tenons compte de vos explications pour établir une note personnalisée.' },
  { titre: 'Discussion avec les assurances', texte: 'Nous discutons avec les assurances de la reconnaissance de votre préjudice et de celui de vos proches.' },
  { titre: 'Procédure devant le tribunal', texte: 'À défaut de règlement amiable, nous vous représentons devant les tribunaux.' },
];
export const accidents = [
  { id: 'materiel', nom: 'Dommages matériels', texte: 'L’indemnisation porte sur le coût des réparations ou sur la valeur du véhicule. L’indisponibilité, les accessoires endommagés et parfois les intérêts d’un crédit entrent aussi en compte.' },
  { id: 'blesse', nom: 'Accident avec blessé', texte: 'Le conducteur blessé doit prouver la responsabilité d’un tiers. Lorsqu’un véhicule automoteur soumis à l’obligation d’assurance automobile est impliqué dans l’accident, les piétons, les cyclistes et les passagers sont indemnisés de leurs dommages corporels sans devoir prouver de responsabilité.' },
  { id: 'mortel', nom: 'Accident mortel', texte: 'Les proches peuvent demander l’indemnisation des frais funéraires, du préjudice moral et de ce que la personne décédée leur apportait.' },
];
export const suivi = 'Nous examinons votre dossier avant de vous recevoir en consultation et vous tenons informé à chaque étape.';
export const flandre = 'Pour les dossiers en Flandre, nous sollicitons leur renvoi devant le tribunal francophone le plus proche et travaillons avec des cabinets flamands.';
