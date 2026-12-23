// Contenu : data/avocats/avocat-boudry/donnees.json et site-actuel/textes (site du cabinet, fiche légale, BCE).
// Généré une fois par script puis relu. Aucun contenu inventé : un fait non publié n'apparaît pas.

export const site = {
  nom: 'Jean BOUDRY Avocats',
  forme: 'SRL',
  barreau: 'Namur',
  bce: '0795.309.235',
  bce_personne: '0821.017.007',
  tva: 'BE 0795.309.235',
  adresse: { rue: 'Rue Georges Attout 56', cp: '5004', commune: 'Namur (Bouge)', geo: [50.4701062, 4.8871746] },
  telephone: '+32 81 46 01 45',
  gsm: '+32 474 34 29 40',
  fax: '+32 81 73 12 06',
  email: 'j.boudry@avocat.be',
  horaires: "Sur rendez-vous, rendez-vous le samedi proposés.",
};

export const avocat = {
 "nom": "Jean Boudry",
 "role": "Avocat au barreau de Namur",
 "inscription": "Inscrit au barreau de Liège depuis 2002 et au barreau de Namur depuis 2008",
 "formation": [
  "D.E.S. en Science et Gestion de l’Environnement",
  "Attestation de formation à la procédure de cassation en matière pénale"
 ],
 "fonctions": [
  "Professeur de droit dans une formation en Gestion d’entreprise",
  "Médiateur de dettes"
 ]
};

export interface Matiere { id: string; nom: string; court: string; resume: string; situations: string[]; procedure: string[]; forfaits: string[][] }
export const matieres: Matiere[] = [
 {
  "id": "immobilier",
  "nom": "Urbanisme, construction, immobilier et bail",
  "court": "Urbanisme et immobilier",
  "resume": "En droit immobilier, le cabinet intervient pour les particuliers, les entreprises, les autorités administratives et les institutions.",
  "situations": [
   "Baux et litiges locatifs : bail de résidence principale, bail étudiant, bail de colocation, bail glissant, bail commercial, bail à ferme, bail de bureau",
   "Recouvrement de loyers et de charges, cautions, libération de la garantie locative, indexation du loyer, expulsion",
   "Renouvellement du bail commercial, cession du fonds de commerce",
   "Achat et vente immobilière : offre d’achat, compromis, acte authentique, vice caché, servitude, bornage, conflit avec l’agence immobilière, responsabilité du notaire",
   "Construction : retard, inexécution, malfaçon ou non-conformité du chantier, réception provisoire, garantie décennale",
   "Voisinage : servitudes, mitoyenneté, bornage, clôture, troubles de voisinage",
   "Urbanisme : permis d’urbanisme, permis d’environnement, permis unique, recours devant le Gouvernement wallon, suspension et annulation devant le Conseil d’État",
   "Infraction d’urbanisme : régularisation, amende transactionnelle, mesure de réparation, Tribunal correctionnel",
   "Copropriété et certaines taxes communales (immeubles inoccupés)"
  ],
  "procedure": [
   "Selon le dossier, la voie suivie est la négociation, la médiation, l’arbitrage ou la procédure judiciaire.",
   "En urbanisme : recours devant le Gouvernement wallon, suspension et annulation devant le Conseil d’État.",
   "Pour une infraction d’urbanisme : régularisation, amende transactionnelle, mesure de réparation ou Tribunal correctionnel."
  ],
  "forfaits": []
 },
 {
  "id": "roulage",
  "nom": "Roulage et circulation routière",
  "court": "Roulage",
  "resume": "Le cabinet défend vos intérêts dans les situations de roulage et de circulation routière.",
  "situations": [
   "Citation devant le Tribunal de police ou le Tribunal correctionnel",
   "Non-respect des signaux, excès de vitesse, défaut d’assurance, défaut d’immatriculation, ceinture, téléphone au volant, priorités, imprégnation alcoolique et ivresse",
   "Accident de roulage : indemnisation du dommage matériel ou moral et de l’incapacité de la victime",
   "Responsabilité civile ou pénale du conducteur responsable d’un accident"
  ],
  "procedure": [
   "Les infractions de roulage sont portées devant le Tribunal de police ou le Tribunal correctionnel.",
   "Après un accident : indemnisation de la victime, responsabilité civile ou pénale du conducteur."
  ],
  "forfaits": [
   [
    "Affaire de roulage : infractions simples",
    "500,00 €"
   ],
   [
    "Affaire de roulage : infractions graves",
    "1 250,00 €"
   ]
  ]
 },
 {
  "id": "famille",
  "nom": "Famille, divorce et hébergement des enfants",
  "court": "Famille",
  "resume": "Le cabinet assiste ses clients devant le Tribunal de la famille.",
  "situations": [
   "Divorce, mesures provisoires et urgentes, pension alimentaire après divorce, liquidation du régime matrimonial",
   "Cohabitation légale (exemple : sort du bail commun)",
   "Filiation, autorité parentale, hébergement des enfants (principal, accessoire, alterné, égalitaire), parts contributives, frais extraordinaires, allocations familiales, choix de l’école, droit aux relations personnelles",
   "Successions : donations et avantages consentis du vivant",
   "Familles recomposées"
  ],
  "procedure": [
   "Les demandes relatives au couple, aux enfants et aux contributions sont portées devant le Tribunal de la famille.",
   "Des mesures provisoires et urgentes peuvent être demandées."
  ],
  "forfaits": [
   [
    "Droit de la famille, mesures urgentes et provisoires, contribution alimentaire et droits vis-à-vis des enfants",
    "1 250,00 €"
   ],
   [
    "Procédure en divorce simple",
    "1 250,00 €"
   ],
   [
    "Liquidation partage",
    "2 500,00 €"
   ],
   [
    "Recherche de la maternité ou de la paternité",
    "1 250,00 €"
   ]
  ]
 },
 {
  "id": "etrangers",
  "nom": "Droit administratif et droit des étrangers",
  "court": "Droit des étrangers",
  "resume": "Demande initiale, renouvellement ou recours contre une décision administrative : Maître Jean Boudry vous accompagne à chaque étape. En droit des étrangers, le cabinet traite des dossiers de clients établis dans toute la Belgique.",
  "situations": [
   "Séjour : études, raisons professionnelles (permis de travail, carte bleue européenne, travailleurs indépendants), humanitaire (9bis), médical (9ter), prolongation ou renouvellement",
   "Regroupement familial",
   "Protection internationale : statut de réfugié ou protection subsidiaire auprès du CGRA, recours devant le Conseil du Contentieux des Étrangers",
   "Refus de séjour, retrait de titre, ordre de quitter le territoire, interdiction d’entrée : recours devant le Conseil du Contentieux des Étrangers et le Conseil d’État",
   "Déclaration de nationalité belge et représentation devant le tribunal en cas de refus",
   "Dossiers impliquant des personnes LGBTQIA+ (protection internationale, regroupement familial, état civil)"
  ],
  "procedure": [
   "Les demandes de protection internationale sont examinées par le CGRA (Commissariat général aux réfugiés et aux apatrides).",
   "Les recours sont introduits devant le Conseil du Contentieux des Étrangers et, selon le cas, devant le Conseil d’État.",
   "Un refus de déclaration de nationalité belge peut être porté devant le tribunal."
  ],
  "forfaits": [
   [
    "Cour d’assises, Conseil d’État, Cour constitutionnelle, Conseil du Contentieux des Étrangers",
    "sur devis"
   ]
  ]
 }
];

export const honoraires = {
 "premier": "150 € TVAC",
 "taux": "150 € à 250 €",
 "base": "L’honoraire de base est déterminé par le temps consacré au dossier, calculé à la minute prestée, avec un éventuel correctif à la hausse selon l’importance des enjeux ou le résultat obtenu.",
 "couvre": [
  "Consultation au cabinet, dans l’entreprise ou chez des tiers",
  "Entretiens téléphoniques",
  "Étude du dossier, recherches, stratégie",
  "Réception, examen et rédaction de courriers et de contrats",
  "Rédaction d’actes de procédure",
  "Entretiens et négociations",
  "Descente sur les lieux, expertises, assemblées de sociétés",
  "Représentation et plaidoiries devant les juridictions"
 ],
 "lettres": "Un forfait de 5 minutes est fixé pour l’examen et le classement d’une lettre simple reçue, et de 10 minutes pour la rédaction d’une lettre simple.",
 "urgence": "Le taux de base peut être majoré de 50 % selon l’urgence demandée par le client ou requise par l’affaire.",
 "complement": "En cas de succès total ou partiel de la mission, l’avocat peut demander un honoraire complémentaire, calculé sur les sommes obtenues (en demande) ou sauvegardées (en défense). Il est égal au montant calculé selon l’enjeu, dont sont déduits les honoraires de base déjà payés.",
 "bareme": [
  [
   "Jusqu’à 3 000 €",
   "300 €",
   "20 %"
  ],
  [
   "De 3 000 à 30 000 €",
   "5 %",
   "15 %"
  ],
  [
   "De 30 000 à 300 000 €",
   "3,75 %",
   "12 %"
  ],
  [
   "Au-delà de 300 000 €",
   "1,5 %",
   "3 %"
  ]
 ],
 "bareme_note": "La base calculée sur l’enjeu tient compte de l’importance de l’affaire, de sa difficulté et du résultat obtenu.",
 "frais": [
  [
   "Ouverture du dossier",
   "50 €"
  ],
  [
   "Dactylographie et envoi d’une lettre",
   "10 €"
  ],
  [
   "Dactylographie (citation, conclusions…)",
   "10 € par page"
  ],
  [
   "Déplacement",
   "0,50 € par km"
  ],
  [
   "Copie ou fax reçu",
   "0,50 € par page"
  ],
  [
   "Envoi recommandé",
   "5 €"
  ],
  [
   "Téléphone vers un poste fixe",
   "0,50 € par minute"
  ],
  [
   "Téléphone vers un GSM",
   "1 € par minute"
  ],
  [
   "Opération financière",
   "2 €"
  ],
  [
   "Photo numérique",
   "1 € la prise, 2 € l’impression"
  ],
  [
   "Hôtel, train, avion, communications internationales",
   "sur factures"
  ],
  [
   "Frais fixes (loyer, assurances, matériel)",
   "5 % de l’ensemble des frais"
  ],
  [
   "Archivage du dossier",
   "non facturé"
  ]
 ],
 "debours": "Les débours sont les dépenses faites pour le compte du client : huissier, expertise, greffe, traduction… Ils sont remboursés à l’avocat ou réglés directement aux tiers.",
 "methode": "Sauf accord du client, la méthode de calcul des honoraires, frais et débours ne change pas pendant le traitement du dossier.",
 "provision": "Une ou plusieurs provisions peuvent être demandées avant et pendant la mission. Elles sont déduites de l’état final.",
 "assurance": "Une assurance « défense en justice » peut intervenir. Le client reste débiteur de ce que l’assureur ne prend pas en charge.",
 "forfaits": [
  [
   "Droit de la famille, mesures urgentes et provisoires, contribution alimentaire et droits vis-à-vis des enfants",
   "1 250,00 €"
  ],
  [
   "Procédure en divorce simple",
   "1 250,00 €"
  ],
  [
   "Liquidation partage",
   "2 500,00 €"
  ],
  [
   "Recherche de la maternité ou de la paternité",
   "1 250,00 €"
  ],
  [
   "Juge des saisies",
   "1 250,00 €"
  ],
  [
   "Affaire de roulage : infractions simples",
   "500,00 €"
  ],
  [
   "Affaire de roulage : infractions graves",
   "1 250,00 €"
  ],
  [
   "Tribunal correctionnel",
   "2 000,00 €"
  ],
  [
   "Cour d’assises, Conseil d’État, Cour constitutionnelle, Conseil du Contentieux des Étrangers",
   "sur devis"
  ]
 ]
};

export const rendezVous: string[][] = [
 [
  "Prendre contact",
  "Par téléphone, par e-mail ou avec la fiche de ce site. Le cabinet reçoit sur rendez-vous et propose également des rendez-vous le samedi."
 ],
 [
  "Choisir le lieu",
  "Au cabinet, à Bouge. L’avocat est aussi disposé à se rendre sur place, par exemple dans votre entreprise ou dans l’immeuble en litige. Des consultations en ligne sont proposées via le module de l’Ordre des avocats du barreau de Namur."
 ],
 [
  "La première consultation",
  "150 € TVAC, sans obligation d’ouvrir un dossier. Elle porte sur les options envisageables, la procédure éventuelle et les intérêts en jeu."
 ],
 [
  "Ensuite",
  "Vous êtes informé à l’avance de la tarification et une convention d’honoraires est signée. Vous êtes invité à suivre votre dossier et informé de son évolution."
 ]
];

export const juridictions: string[] = [
 "Tribunal de première instance de Namur (divisions de Namur et de Dinant)",
 "Tribunal de première instance de Liège (divisions de Liège, Huy et Verviers)",
 "Tribunaux de l’entreprise",
 "Tribunaux de première instance du Brabant wallon et du Hainaut"
];

export const dossier = {
  reference: 'Dossier Boudry',
  note_forfaits: "Ordres de grandeur des honoraires de base d’une procédure, publiés par le cabinet à titre exemplatif pour les affaires non évaluables en argent. Frais et débours en plus.",
  mise_en_garde: "N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.",
  sommaire: [
    { num: '1', titre: 'Qui tient le dossier', ancre: 's1' },
    { num: '2', titre: 'Matières', ancre: 's2' },
    { num: '3', titre: 'Honoraires', ancre: 's3' },
    { num: '4', titre: 'Situations', ancre: 's4' },
    { num: '5', titre: 'Premier rendez-vous', ancre: 's5' },
    { num: '6', titre: 'Fiche d’ouverture', ancre: 's6' },
    { num: '7', titre: 'Mentions', ancre: 's7' },
  ],
};

export const description = 'Jean BOUDRY Avocats à Namur (Bouge) : immobilier, roulage, famille, droit des étrangers. Honoraires publiés, sur rendez-vous.';
export const adresseLigne = () => `${site.adresse.rue}, ${site.adresse.cp} ${site.adresse.commune}`;
export const telHref = (t: string = site.telephone) => `tel:${t.replace(/[^+\d]/g, '')}`;
