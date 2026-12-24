// Toutes les données viennent de data/avocats/evrard-avocat/ (donnees.json, dossier.md, site-actuel/textes).
export const cabinet = {
  nom: 'Avocats Evrard', // evrard-namur.be
  avocat: 'Maître Olivier Evrard',
  tel: { affiche: '083 61 10 81', href: 'tel:+3283611081' }, // evrard-namur.be
  mobile: { affiche: '0479 57 65 70', href: 'tel:+32479576570' }, // page contact, BCE
  email: 'o.evrard@evrard-namur.be', // BCE
  horaires: [['Lundi au vendredi', '8 h 30 à 18 h 30'], ['Samedi et dimanche', 'Fermé']], // victime-accident.be
  adresses: [
    { ville: 'Assesse', libelle: 'Cabinet principal', rue: 'Mianoye 11', cp: '5330' },
    { ville: 'Namur', libelle: 'Cabinet secondaire', rue: 'Rue de Bruxelles 57', cp: '5000' },
  ],
  titre: 'droit de la circulation routière et réparation du dommage', // titre de spécialiste, sites du cabinet
};
export const plan = (rue: string, cp: string, ville: string) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${rue}, ${cp} ${ville}, Belgique`)}`;

export type Matiere = { id: string; nom: string; texte?: string; points?: string[] };
// infractions-routieres.be
export const poursuivi: Matiere[] = [
  { id: 'infractions', nom: 'Infractions à la circulation', texte: 'Nous vérifions si l’infraction qui vous est reprochée est établie et vous défendons devant le tribunal de police.', points: ['Convocation devant le tribunal de police', 'Audition policière', 'Perception immédiate ou demande de renseignements'] },
  { id: 'vitesse', nom: 'Excès de vitesse', texte: 'Nous répondons à vos questions et assurons votre défense devant le tribunal de police.', points: ['Une vitesse est mesurée, mais la sanction tient compte d’une vitesse corrigée.'] },
  { id: 'alcool', nom: 'Alcool au volant', texte: 'Nous vérifions que les formes ont été respectées et envisageons avec vous votre défense devant le tribunal de police.', points: ['Alcoolémie', 'Ivresse au volant'] },
  { id: 'fuite', nom: 'Délit de fuite', texte: 'Nous vous écoutons sur les circonstances et vérifions si les conditions de l’infraction sont réunies.' },
  { id: 'assurance', nom: 'Défaut d’assurance', texte: 'Nous vous informons sur les peines qui peuvent être prononcées et vous défendons devant le tribunal de police.' },
  { id: 'immatriculation', nom: 'Contrôle technique et immatriculation', texte: 'Nous répondons à vos questions et assurons votre défense devant les tribunaux.' },
];
// victime-accident.be
export const victime: Matiere[] = [
  { id: 'materiel', nom: 'Accident avec dégâts matériels', texte: 'L’indemnisation porte tantôt sur le coût des réparations, tantôt sur la valeur du véhicule sinistré. Il faut aussi tenir compte de l’indisponibilité du véhicule et des accessoires endommagés.', points: ['Si les assureurs n’ont pas réglé le sinistre, la victime doit démontrer la responsabilité de l’autre conducteur.'] },
  { id: 'blesse', nom: 'Accident avec blessé', texte: 'La victime doit être accompagnée dès les premières démarches, et spécialement lors d’une expertise médicale.', points: ['Le conducteur blessé doit démontrer la responsabilité d’un tiers.', 'Lorsqu’un véhicule automoteur soumis à l’obligation d’assurance automobile est impliqué dans l’accident, les piétons, cyclistes et passagers bénéficient d’une indemnisation automatique de leurs dommages corporels, sans responsabilité à démontrer.'] },
  { id: 'mortel', nom: 'Accident mortel', texte: 'Selon les circonstances de l’accident, les proches peuvent réclamer l’indemnisation du préjudice moral et des avantages que le défunt leur apportait.' },
  { id: 'assureur', nom: 'Litige avec votre assureur', texte: 'L’assureur peut décliner son intervention en invoquant une exclusion ou une déchéance. Lorsque ce refus n’est pas fondé, il convient de faire valoir vos droits.', points: ['Désaccord avec l’assureur RC auto ou protection juridique', 'Vérification de l’indemnité proposée', 'Action récursoire de l’assureur RC auto'] },
];
// infractions-routieres.be, page récupération de créances
export const creances: Matiere = { id: 'creances', nom: 'Récupération de créances impayées', texte: 'Que votre débiteur soit un professionnel ou un consommateur, nous pouvons vous proposer plusieurs démarches en fonction de vos besoins.', points: ['Retard de paiement de clients d’une entreprise', 'Des alternatives à la procédure judiciaire existent si les démarches amiables restent sans réponse.'] };

// victime-accident.be, parcours publié
export const parcours = [
  ['Premier contact', 'Information et premières explications sur les termes et étapes de l’indemnisation.'],
  ['Expertise médicale', 'Assistance durant vos rencontres avec les médecins.'],
  ['Note d’indemnisation', 'Préparée en tenant compte de vos explications.'],
  ['Discussion avec les assurances', 'Recherche d’une reconnaissance de votre préjudice.'],
  ['Tribunal', 'À défaut de règlement amiable, la procédure judiciaire.'],
];
export const tribunaux = 'Nous représentons nos clients devant les tribunaux de Wallonie et à Bruxelles. Pour les dossiers en Flandre, nous sollicitons leur renvoi devant le tribunal francophone le plus proche et travaillons avec des cabinets flamands expérimentés.';
