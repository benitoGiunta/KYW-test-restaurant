// Modèle de données = modele_donnees de data/portfolio-avocats/fiche-metier.json ; contenu = client/donnees.json.
// Règle : tout champ non prouvé est null / vide, ou porte placeholder: true ; aucun titre de spécialiste, aucun nom de
// client, aucune promesse de résultat. L'export `placeholders` liste tous les champs non prouvés (chemins).

export interface Statut { placeholder?: boolean; illustratif?: boolean }
export interface Horaire { jours: string; heures: string }
export interface QR { q: string; r: string }
export interface Cabinet {
  nom: string; nom_court: string; forme: string; barreau: string; bce: string | null; tva: string | null;
  fondation: number | null; bce_date_debut: string | null; accroche: string; presentation: string;
  valeurs: { titre: string; texte: string }[]; formation: string | null; reseau: string | null; langues: string[] | null;
  adresse: { rue: string; cp: string; commune: string; geo: [number, number] | null };
  telephone: string; fax: string | null; telephone_urgence: string | null; email: string; site: string | null;
  horaires: Horaire[]; mention_horaires: string | null; reseaux: { facebook: string | null; linkedin: string | null };
}
export interface Avocat {
  id: string; nom: string; role: string; inscription: number | null; matieres: string[]; matieres_preferentielles: string[];
  presentation: string | null; langues: string[] | null; titres: string[]; parcours: string | null;
  publications: string[]; photo: string | null; email: string | null;
}
export interface Membre { nom: string; role: string; depuis: number | null; photo: string | null }
export interface Matiere {
  id: string; nom: string; nomenclature: string | null; public: 'particuliers' | 'entreprises' | 'les deux' | string;
  resume: string; situations: string[]; faq: QR[]; avocats: string[];
  sous_matieres?: { titre: string; accroche_situation: string | null; resume: string | null; url: string | null }[];
}
export interface Service { titre: string; texte: string; questions: string[] }
export interface Honoraires {
  methode: string; convention: string | null; taux_horaire_indicatif: string | null; proportionnel: string[][];
  abonnement: string | null; premier_rdv: { duree_min: number | null; cout: string | null };
  forfaits: { objet: string; prix: string | null }[]; provision: string | null; tva: string; frais: string | null;
  debours: string | null; indemnite_procedure: string | null; protection_juridique: boolean;
  protection_juridique_texte: string | null; aide_juridique: boolean | null;
}
export interface RendezVous {
  modes: string[]; delai: string | null; documents: string[]; documents_statut?: Statut;
  etapes: ({ titre: string; texte: string } & Statut)[]; formulaire: string[]; lien_externe: string | null;
}
export interface Publication { titre: string; date: string | null; annee?: number; auteur: string; matiere: string; resume: string | null; url: string | null }
export interface Donnees {
  cabinet: Cabinet; avocats: Avocat[]; equipe_administrative: Membre[]; matieres: Matiere[]; services: Service[];
  honoraires: Honoraires; rendez_vous: RendezVous; publications: Publication[];
  acces: { palais_justice: string | null; parking: string | null; transports: string | null; pmr: boolean | null; texte_client: string | null; juridictions: string[]; etranger: string[] };
  mentions: { assurance_rc: string | null; ordre: string; deontologie_url: string; confidentialite: string };
  avis: { note: number | null; nombre: number | null; source: string | null; date: string | null };
}

export const site: Donnees = {
 "cabinet": {
  "nom": "HEGER Association d'avocats",
  "nom_court": "Heger Association",
  "forme": "SRL",
  "barreau": "Namur",
  "bce": "0463.855.780",
  "tva": "BE0463.855.780",
  "fondation": null,
  "bce_date_debut": "1998-07-17",
  "accroche": "Un conseil ? Prenons le temps d'en parler...",
  "presentation": "Fort d'une expérience acquise au fil des années, l'association HEGER a développé des compétences et une expertise de plus en plus pointues au service de ses clients.",
  "valeurs": [
   {
    "titre": "Excellence",
    "texte": "Fort d’une expérience acquise au fil des années, l’association HEGER a développé des compétences et une expertise de plus en plus pointues au service de ses clients."
   },
   {
    "titre": "Exigence",
    "texte": "Les associés et collaborateurs de l’association HEGER mettent leur expérience en commun pour défendre avec rigueur et probité les causes qui leur sont soumises."
   },
   {
    "titre": "Expertise",
    "texte": "L’association HEGER a développé une expertise particulière dans 15 pôles de compétence et plus spécifiquement en droit des assurances et des responsabilités (en ce compris le droit de la circulation routière et de l’indemnisation des dommages corporels), le droit de la construction, le droit médical, le droit de la chasse et des dégâts de gibier et le droit familial."
   },
   {
    "titre": "Performance",
    "texte": "L’association HEGER s’est inscrite dans le processus 3.0 des services juridiques afin de les rendre plus performants et transparents: outils de communication en ligne, modules de calcul, digitalisation des données, respect du RGPD, etc."
   }
  ],
  "formation": "Le droit étant une matière en perpétuelle évolution au regard de l’inflation législative et des développements jurisprudentiels, les avocats du cabinet sont soumis à une obligation de formation permanente qui les contraint à consacrer une partie non négligeable de leur temps à de nombreux colloques et conférences, ce qui leur permet de rester parfaitement à la pointe et fidèles aux critères d’exigence.",
  "reseau": "L’association est d’ailleurs membre fondateur d’Eurojuris, un réseau de cabinets d’avocats en Belgique et à l’étranger, sélectionnés sur base de critères stricts de qualité.",
  "langues": null,
  "adresse": {
   "rue": "Route de Louvain-la-Neuve 4/2",
   "cp": "5001",
   "commune": "Namur",
   "geo": null
  },
  "telephone": "+32 81 23 08 13",
  "fax": "081 22 28 13",
  "telephone_urgence": null,
  "email": "info@avocatsheger.be",
  "site": "https://www.avocatsheger.be",
  "horaires": [
   {
    "jours": "Du lundi au vendredi",
    "heures": "08h30 à 17h30"
   },
   {
    "jours": "Mercredi",
    "heures": "bureau fermé"
   }
  ],
  "mention_horaires": "Sur rendez-vous uniquement",
  "reseaux": {
   "facebook": "https://www.facebook.com/avocats.namur.heger",
   "linkedin": "https://www.linkedin.com/company/heger-association-avocats-namur/"
  }
 },
 "avocats": [
  {
   "id": "fauconval",
   "nom": "Grégory de Fauconval",
   "role": "associé",
   "inscription": 2013,
   "matieres": [
    "circulation",
    "dommage-corporel",
    "responsabilite-medicale",
    "assurances",
    "construction",
    "bail-voisinage"
   ],
   "matieres_preferentielles": [
    "Droit des assurances et des responsabilités (médicale, professionnelle, incendie, familiale, etc.)",
    "Indemnisation de dommages corporels (responsabilités, expertise, évaluation, indemnisation)",
    "Droit de la circulation routière (défense pénale et civile)",
    "Droit de la construction (maîtres d’ouvrage, architecte, ingénieur, entrepreneur)",
    "Droit de la chasse et des dégâts de gibier"
   ],
   "presentation": "Me Grégory de FAUCONVAL est avocat au Barreau de Namur depuis 2013. Il pratique le droit des assurances et des responsabilités, ainsi que l'indemnisation des préjudices corporels.",
   "langues": null,
   "titres": [],
   "parcours": "Titulaire d’un master en droit de l’ULB en 2011\nPrestation de serment au Barreau de Namur en 2013\nCollaborateur au sein du cabinet depuis 2013\nMembre de la Conférence du Jeune Barreau de Namur de 2014 à 2017\nAvocat associé depuis 2018",
   "publications": [
    "G. de FAUCONVAL, « L’alcool et le consentement en droit civil », in S. GILSON (Dir.), L’alcool et le droit, Anthemis, 2021, pp. 35-46"
   ],
   "photo": "photos/gregory-de-fauconval.webp",
   "email": null
  },
  {
   "id": "bayet",
   "nom": "Marie-Luce Bayet",
   "role": "collaboratrice",
   "inscription": 1989,
   "matieres": [
    "dommage-corporel",
    "responsabilite-medicale",
    "assurances",
    "construction",
    "bail-voisinage",
    "entreprises"
   ],
   "matieres_preferentielles": [
    "Droit des assurances et des responsabilités",
    "Responsabilité médicale",
    "Indemnisation de dommages corporels",
    "Droit de la construction",
    "Expropriations pour cause d’utilité publique",
    "Droit commercial",
    "Droit du bail"
   ],
   "presentation": "Me Marie-Luce BAYET est avocate au Barreau de Namur depuis 1989. Elle pratique le droit des assurances et des responsabilités, ainsi que le droit médical, le droit commercial et les expropriations pour cause d'utilité publique.",
   "langues": null,
   "titres": [],
   "parcours": "Titulaire d’une licence en droit de l’UCL en 1989\nPrestation de serment au Barreau de Namur en 1989\nCollaborateur au sein du cabinet depuis 1989\nCoauteur de « La responsabilité médicale, essai de synthèse »\nOrateur dans le cadre de diverses conférences",
   "publications": [],
   "photo": "photos/marie-luce-bayet.webp",
   "email": null
  },
  {
   "id": "van-helleputte",
   "nom": "Emmanuelle van Helleputte",
   "role": "collaboratrice",
   "inscription": 2007,
   "matieres": [
    "dommage-corporel",
    "responsabilite-medicale",
    "assurances",
    "construction"
   ],
   "matieres_preferentielles": [
    "Droit des assurances et des responsabilités",
    "Responsabilité médicale",
    "Indemnisation des préjudices corporels",
    "Droit de la construction"
   ],
   "presentation": "Me Emmanuelle van HELLEPUTTE est avocate depuis 2007. Elle pratique essentiellement le droit des assurances et de la responsabilité médicale, l'indemnisation des préjudices corporels ainsi que le droit de la construction.",
   "langues": null,
   "titres": [],
   "parcours": "Titulaire d’une licence en droit de l’UCL en 2006\nPrestation de serment au Barreau de Bruxelles en 2007\nLL.M en propriété intellectuelle et technologies de l’information et télécommunications en 2018\nMaster en Notariat en 2018\nCollaborateur au sein du cabinet depuis 2024",
   "publications": [],
   "photo": "photos/emmanuelle-van-helleputte.webp",
   "email": null
  },
  {
   "id": "colot",
   "nom": "Perrine Colot",
   "role": "collaboratrice",
   "inscription": null,
   "matieres": [
    "dommage-corporel",
    "assurances",
    "bail-voisinage"
   ],
   "matieres_preferentielles": [
    "Droit des assurances et des responsabilités",
    "Droit de l’indemnisation des dommages corporels",
    "Droit du bail et des conflits de voisinage",
    "Droit des biens"
   ],
   "presentation": "Me Perrine COLOT est avocate au Barreau de Namur. Elle pratique essentiellement le droit des assurances et des responsabilités, le droit de l'indemnisation des dommages corporels, le droit du bail et des conflits de voisinages, ainsi que le droit des biens.",
   "langues": null,
   "titres": [],
   "parcours": "Titulaire d’un master en droit de l’UCL\nPrestation de serment au Barreau de Namur\nCollaboratrice au sein du cabinet depuis 2026",
   "publications": [],
   "photo": null,
   "email": null
  },
  {
   "id": "pierard",
   "nom": "Inès Pierard",
   "role": "collaboratrice",
   "inscription": null,
   "matieres": [
    "dommage-corporel",
    "assurances",
    "bail-voisinage",
    "famille"
   ],
   "matieres_preferentielles": [
    "Droit des assurances et des responsabilités",
    "Droit de l’indemnisation des dommages corporels",
    "Droit de la famille",
    "Droit du bail et des conflits de voisinage",
    "Droit des biens"
   ],
   "presentation": "Me Inès PIERARD est avocate au Barreau de Namur. Elle pratique essentiellement le droit des assurances et des responsabilités, le droit de l'indemnisation des dommages corporels, le droit de la famille, le droit du bail et des conflits de voisinages, ainsi que le droit des biens.",
   "langues": null,
   "titres": [],
   "parcours": "Titulaire d’un master en droit de l’UCL\nPrestation de serment au Barreau de Namur\nCollaboratrice au sein du cabinet depuis 2026",
   "publications": [],
   "photo": null,
   "email": null
  }
 ],
 "equipe_administrative": [
  {
   "nom": "Isabelle Laloux",
   "role": "assistante",
   "depuis": 1990,
   "photo": "photos/isabelle-laloux.webp"
  },
  {
   "nom": "Cécile Vranckx",
   "role": "assistante administrative et comptable",
   "depuis": 1999,
   "photo": "photos/cecile-vranckx.webp"
  }
 ],
 "matieres": [
  {
   "id": "circulation",
   "nom": "Droit de la circulation routière",
   "nomenclature": null,
   "public": "particuliers",
   "resume": "Le Procureur du Roi poursuit la répression des infractions et cite leur auteur à comparaître devant le Tribunal de Police.",
   "situations": [
    "J'ai commis une infraction de roulage et je suis cité devant le Tribunal de Police.",
    "Je suis victime ou responsable d’un accident de la circulation"
   ],
   "faq": [
    {
     "q": "Pourquoi ai-je reçu un Pro Justitia ?",
     "r": "Vous avez reçu un document intitulé « pro justitia » et vous êtes poursuivi du chef d’infractions de roulage par le Parquet de police ? Ou au contraire, vous avez été victime d’une infraction de roulage et souhaitez réclamer l’indemnisation de votre dommage ?"
    },
    {
     "q": "Que couvre une assurance omnium ?",
     "r": "L’assurance omnium est une assurance facultative pour les véhicules à moteur qui offre une couverture plus étendue que l’assurance responsabilité civile obligatoire."
    },
    {
     "q": "Quel est le juge compétent en cas d’accident de la route ?",
     "r": "C’est le Tribunal de police qui est compétente pour examiner toute action en réparation d’un dommage subi dans le cadre d’un accident de la circulation."
    },
    {
     "q": "Quelle différence entre un état d’ivresse et un état d’imprégnation alcoolique ?",
     "r": "L’état d’ivresse et l’état d’imprégnation alcoolique sont deux notions distinctes en matière de conduite sous l’influence de l’alcool."
    },
    {
     "q": "Quelle est la force probante d’un radar automatique ?",
     "r": "La valeur probante spéciale attachée à une constatation fondée sur des preuves matérielles fournies par un appareil fonctionnant automatiquement au sens de l’article 62, alinéa 3, de la loi relative à la police de la circulation routière ne peut être renversée que par une preuve contraire solide; la persistance d’un doute ne suffit pas à apporter cette preuve contraire."
    }
   ],
   "avocats": [
    "fauconval"
   ],
   "sous_matieres": [
    {
     "titre": "Infractions de la Route",
     "accroche_situation": "J'ai commis une infraction de roulage et je suis cité devant le Tribunal de Police.",
     "resume": "Le Procureur du Roi poursuit la répression des infractions et cite leur auteur à comparaître devant le Tribunal de Police.",
     "url": "https://www.avocatsheger.be/infractions-de-la-route/"
    },
    {
     "titre": "Comment gérer les responsabilités après un accident de la circulation ?",
     "accroche_situation": "Je suis victime ou responsable d’un accident de la circulation",
     "resume": "Assurez-vous de votre sécurité et celle des autres : Mettez-vous à l’abri si possible et appelez les services d’urgence si nécessaire.",
     "url": "https://www.avocatsheger.be/accident-de-la-route/"
    },
    {
     "titre": "Droit de la Circulation Routière",
     "accroche_situation": null,
     "resume": null,
     "url": "https://www.avocatsheger.be/droit-de-la-circulation/"
    }
   ]
  },
  {
   "id": "dommage-corporel",
   "nom": "Indemnisation des dommages corporels",
   "nomenclature": null,
   "public": "particuliers",
   "resume": "Lorsque vous êtes victime d’un accident de la circulation, que ce soit comme conducteur, passager ou usager faible de la route, vous subissez des dommages matériels et/ou des préjudices corporels qui doivent être évalués et faire l’objet d’une indemnisation du tiers responsable et/ou de son assureur.",
   "situations": [
    "J'ai été Victime d'un Accident et je souhaiterais obtenir Réparation des Dommages.",
    "J'ai été victime de dommages corporels et je souhaiterais obtenir réparation."
   ],
   "faq": [
    {
     "q": "Comment déterminer les dommages ?",
     "r": "En cas d’accident de la circulation, la détermination des dommages est réalisée selon un processus qui peut varier en fonction des circonstances de l’accident, des parties impliquées et des assurances souscrites."
    },
    {
     "q": "Comment évaluer les préjudices ?",
     "r": "L’évaluation des préjudices corporels est souvent réalisée par un médecin expert ou par un médecin-conseil."
    },
    {
     "q": "Quels sont les préjudices corporels indemnisables ?",
     "r": "Les préjudices corporels indemnisables peuvent varier en fonction de la nature et de la gravité des dommages subis."
    },
    {
     "q": "Qu’est-ce que la capitalisation du dommage corporel ?",
     "r": "La capitalisation du dommage corporel est une méthode d’évaluation du préjudice subi par une victime d’un dommage corporel."
    },
    {
     "q": "Qu’est-ce que le préjudice ménager indemnisable ?",
     "r": "Le préjudice ménager indemnisable correspond au préjudice subi par la victime d’un dommage corporel du fait de ne plus être en mesure d’accomplir les tâches ménagères habituelles, telles que le ménage, la cuisine, les courses, etc."
    }
   ],
   "avocats": [
    "fauconval",
    "bayet",
    "van-helleputte",
    "colot",
    "pierard"
   ],
   "sous_matieres": [
    {
     "titre": "Indemnisation des Dommages",
     "accroche_situation": "J'ai été Victime d'un Accident et je souhaiterais obtenir Réparation des Dommages.",
     "resume": "Lorsque vous êtes victime d’un accident de la circulation, que ce soit comme conducteur, passager ou usager faible de la route, vous subissez des dommages matériels et/ou des préjudices corporels qui doivent être évalués et faire l’objet d’une indemnisation du tiers responsable et/ou de son assureur.",
     "url": "https://www.avocatsheger.be/indemnisation-des-dommages/"
    },
    {
     "titre": "Indemnisation des Préjudices Corporels",
     "accroche_situation": "J'ai été victime de dommages corporels et je souhaiterais obtenir réparation.",
     "resume": "Lorsque vous êtes victime d’une erreur médicale ou d’un accident de la circulation, vous subissez des préjudices corporels et certainement de nombreuses conséquences financières qui doivent être évalués et faire l’objet d’une indemnisation du tiers responsable et/ou de son assureur.",
     "url": "https://www.avocatsheger.be/indemnisation-des-prejudices-corporels/"
    }
   ]
  },
  {
   "id": "responsabilite-medicale",
   "nom": "Responsabilité médicale",
   "nomenclature": null,
   "public": "les deux",
   "resume": "L’aléa thérapeutique peut conduire à un dommage anormal sans qu’une faute ne puisse être reprochée au prestataire de soins, tandis que la responsabilité médicale exige la démonstration d’une faute médicale, à savoir un manquement aux règles de l’art de la médecine, au moment du diagnostic, de la prévention, de la prescription de soins ou des analyses médicales.",
   "situations": [
    "Je suis victime d'une erreur médicale et je subis des préjudices corporels.",
    "Je suis un professionnel des soins de santé et ma responsabilité pourrait être engagée."
   ],
   "faq": [
    {
     "q": "Comment déterminer une faute médicale ?",
     "r": "La détermination d’une faute médicale est une question complexe qui dépend des circonstances spécifiques de chaque cas."
    },
    {
     "q": "Comment se déroule une expertise médicale judiciaire ?",
     "r": "Une expertise médicale judiciaire est une procédure qui a pour but de déterminer la nature et l’étendue des dommages corporels subis par une personne à la suite d’un événement ayant donné lieu à une procédure judiciaire."
    },
    {
     "q": "Qu’est-ce que la responsabilité médicale en Belgique ?",
     "r": "Les professionnels de la santé, y compris les médecins, les dentistes, les infirmières et les autres professionnels de la santé, sont tenus de fournir des soins conformes aux normes de pratique acceptées et de respecter les droits des patients."
    },
    {
     "q": "Vous avez été victime d’une faute médicale ?",
     "r": "La responsabilité en matière médicale n’est guère différente de la responsabilité civile classique (contractuelle et extracontractuelle). Ainsi, les principes qui régissent la responsabilité civile trouvent à s’appliquer aux cas de responsabilité médicale."
    }
   ],
   "avocats": [
    "fauconval",
    "bayet",
    "van-helleputte"
   ],
   "sous_matieres": [
    {
     "titre": "Erreur médicale",
     "accroche_situation": "Je suis victime d'une erreur médicale et je subis des préjudices corporels.",
     "resume": "L’aléa thérapeutique peut conduire à un dommage anormal sans qu’une faute ne puisse être reprochée au prestataire de soins, tandis que la responsabilité médicale exige la démonstration d’une faute médicale, à savoir un manquement aux règles de l’art de la médecine, au moment du diagnostic, de la prévention, de la prescription de soins ou des analyses médicales.",
     "url": "https://www.avocatsheger.be/erreur-medicale/"
    },
    {
     "titre": "RC des soins de santé",
     "accroche_situation": "Je suis un professionnel des soins de santé et ma responsabilité pourrait être engagée.",
     "resume": "En tant que professionnel de soins de santé, vous n’êtes pas à l’abri d’une erreur médicale ou d’une négligence qui pourrait engager votre responsabilité.",
     "url": "https://www.avocatsheger.be/rc-des-soins-de-sante/"
    }
   ]
  },
  {
   "id": "assurances",
   "nom": "Assurances et responsabilités",
   "nomenclature": null,
   "public": "les deux",
   "resume": "Il est très facile de provoquer volontairement un incendie mais il est souvent difficile de l’éteindre.",
   "situations": [
    "Mon assureur RC Incendie / Immeuble refuse d'intervenir et d'indemniser mes dommages.",
    "Mon assurance RC Professionnelle refuse d'intervenir pour défendre mes intérêts.",
    "Je suis confronté à une faute professionnelle et j'aimerais connaître mes droits.",
    "Mon enfant a commis un acte objectivement illicite et ma responsabilité civile est engagée."
   ],
   "faq": [
    {
     "q": "Quel est le rôle d’une RC incendie ou immeuble ?",
     "r": "Lorsqu’un problème survient chez vous, il peut arriver que d’autres habitations soient également touchées. Un incendie, par exemple, peut se transmettre à d’autres immeubles. Une fuite d’eau dans votre salle de bain peut provoquer des problèmes d’humidité chez vos voisins. Pour l’indemnisation des dommages, vous pouvez faire appel à votre assurance incendie."
    },
    {
     "q": "Quel est l’intérêt de disposer d’une assurance protection juridique (défense en justice) ?",
     "r": "Si vous êtes poursuivi devant la chambre pénale du Tribunal de police ou que vous avez été victime d’un accident de la circulation dont il convient de réclamer l’indemnisation, peut-être bénéficiez-vous d’une assurance protection juridique ?"
    },
    {
     "q": "Quelles sont les assurances de RC professionnelles ?",
     "r": "Il existe plusieurs types d’assurances responsabilité civile professionnelle que les professionnels peuvent souscrire pour se protéger contre les risques liés à leur activité professionnelle."
    },
    {
     "q": "Quelles sont les obligations professionnelles du courtier en assurance ?",
     "r": "Le courtier en assurance est un professionnel réglementé dont le rôle est de conseiller les clients et de les aider à choisir les produits d’assurance les plus adaptés à leurs besoins."
    },
    {
     "q": "Qu’est-ce que la responsabilité civile ?",
     "r": "Vous avez subi un dommage en raison d’une faute commise par un tiers ? Vous estimez que sa responsabilité est engagée ? Ou au contraire, une personne soutient que vous êtes responsable de son dommage ?"
    }
   ],
   "avocats": [
    "fauconval",
    "bayet",
    "van-helleputte",
    "colot",
    "pierard"
   ],
   "sous_matieres": [
    {
     "titre": "RC Incendie / Immeuble",
     "accroche_situation": "Mon assureur RC Incendie / Immeuble refuse d'intervenir et d'indemniser mes dommages.",
     "resume": "Il est très facile de provoquer volontairement un incendie mais il est souvent difficile de l’éteindre.",
     "url": "https://www.avocatsheger.be/rc-incendie-immeuble/"
    },
    {
     "titre": "RC Professionnelle",
     "accroche_situation": "Mon assurance RC Professionnelle refuse d'intervenir pour défendre mes intérêts.",
     "resume": "L’exercice de certaines activités professionnelles doit être obligatoirement assuré en responsabilité civil : les architectes, les médecins, les comptables, les agents immobiliers, les géomètres experts, etc. Tandis que pour d’autres activités, une telle assurance n’est pas obligatoire.",
     "url": "https://www.avocatsheger.be/rc-professionnelle/"
    },
    {
     "titre": "Responsabilités Professionnelles",
     "accroche_situation": "Je suis confronté à une faute professionnelle et j'aimerais connaître mes droits.",
     "resume": "Nos activités professionnelles sont de plus en plus encadrées juridiquement et soumises à de multiples obligations. Que celles-ci soient contractuelles, règlementaires ou déontologiques, un manquement peut engager votre responsabilité professionnelle et être source de sanction contractuelle et financière.",
     "url": "https://www.avocatsheger.be/responsabilites-professionnelles/"
    },
    {
     "titre": "RC Familiale",
     "accroche_situation": "Mon enfant a commis un acte objectivement illicite et ma responsabilité civile est engagée.",
     "resume": null,
     "url": "https://www.avocatsheger.be/rc-familiale/"
    }
   ]
  },
  {
   "id": "construction",
   "nom": "Droit de la construction",
   "nomenclature": null,
   "public": "les deux",
   "resume": "Un projet de construction ou de rénovation est souvent source de conflits entre les divers intervenants. Que vous soyez maître d’ouvrage, architecte, ingénieur ou entrepreneur, chacun doit respecter ses obligations pour contribuer à la réussite du projet dont les enjeux financiers peuvent être conséquents.",
   "situations": [
    "J'ai entrepris des travaux de construction ou de rénovation de mon habitation. Rien ne se passe comme prévu."
   ],
   "faq": [
    {
     "q": "Comment évaluer les dommages en droit de la construction ?",
     "r": "L’évaluation des dommages en droit de la construction dépend des circonstances spécifiques de chaque cas. Toutefois, voici quelques éléments qui peuvent être pris en compte pour évaluer les dommages"
    },
    {
     "q": "Dans le cadre d’une construction ou d’une rénovation, la stabilité et la solidité de l’immeuble est mise en péril ?",
     "r": "L’assurance RC décennale couvre la responsabilité des acteurs de la construction pour les dommages qui peuvent mettre en péril la solidité ou la stabilité du gros œuvre fermé du bâtiment, sur une période de 10 ans."
    },
    {
     "q": "Existe-t-il une assurance obligatoire pour les entrepreneurs ?",
     "r": "Une proposition de loi a été déposée, visant à obliger les entrepreneurs de travaux immobiliers à souscrire une assurance professionnelle du même type que celle qui s’impose à l’architecte."
    },
    {
     "q": "Quelle est la procédure en droit de la construction ?",
     "r": "La procédure en droit de la construction dépend de la nature du litige et du tribunal compétent pour le traiter. Voici les étapes générales d’une procédure en droit de la construction."
    },
    {
     "q": "Quelles responsabilités dans le cadre d’une construction ou rénovation d’immeuble ?",
     "r": "Si vous avez fait construire un immeuble ou rénover une habitation et vous avez subi un dommage ? Ou au contraire, vous êtes un professionnel de la construction (maîtres d’ouvrage, entrepreneur, architecte, ingénieur, sous-traitant, etc.) et votre responsabilité est susceptible d’être engagée ?"
    }
   ],
   "avocats": [
    "fauconval",
    "bayet",
    "van-helleputte"
   ],
   "sous_matieres": [
    {
     "titre": "Droit de la Construction",
     "accroche_situation": "J'ai entrepris des travaux de construction ou de rénovation de mon habitation. Rien ne se passe comme prévu.",
     "resume": "Un projet de construction ou de rénovation est souvent source de conflits entre les divers intervenants. Que vous soyez maître d’ouvrage, architecte, ingénieur ou entrepreneur, chacun doit respecter ses obligations pour contribuer à la réussite du projet dont les enjeux financiers peuvent être conséquents.",
     "url": "https://www.avocatsheger.be/droit-de-la-construction/"
    }
   ]
  },
  {
   "id": "bail-voisinage",
   "nom": "Bail, voisinage et dégâts de gibier",
   "nomenclature": null,
   "public": "les deux",
   "resume": "Le droit du bail est une matière qui s’avère plus complexe et technique qu’elle ne le parait dès lors qu’elle est strictement encadrée par la loi pour protéger plus largement le droit à un logement décent.",
   "situations": [
    "Je suis propriétaire ou locataire d'un immeuble. L'exécution du contrat de bail est compliquée et il y a des arriérés de loyer.",
    "Je suis en conflit avec mon voisin et je subis un trouble excessif de voisinage.",
    "Je suis confronté à des dégâts de gibier, soit comme chasseur, soit comme agriculteur ou particulier."
   ],
   "faq": [
    {
     "q": "Comment démontrer l’insalubrité d’un logement loué ?",
     "r": "Un logement doit être décent et salubre pour pouvoir être loué. Si un locataire constate des défauts d’entretien ou des problèmes d’insalubrité dans le logement qu’il loue, il doit le signaler au propriétaire."
    },
    {
     "q": "Comment établir un état des lieux de sortie ?",
     "r": "L’état des lieux de sortie est une étape importante lorsqu’un locataire quitte un logement loué. Il permet de constater l’état dans lequel se trouve le logement à la fin du bail et de déterminer les éventuelles réparations à effectuer ou les retenues à opérer sur la garantie locative."
    },
    {
     "q": "Comment introduire une demande d’expulsion en droit du bail  ?",
     "r": "L’expulsion d’un locataire est également une mesure grave qui ne peut être prise qu’en dernier recours, après l’épuisement de toutes les autres options de règlement des conflits."
    },
    {
     "q": "Comment mettre fin à un bail de courte durée ?",
     "r": "Il est possible que le preneur et le bailleur concluent un contrat écrit, ou des contrats successifs, pour une durée totale ne dépassant pas trois ans."
    },
    {
     "q": "Comment mettre fin à un bail de longue durée ?",
     "r": "Après la durée de location de neuf ans, le locataire et le bailleur peuvent mettre fin au contrat. Ils ne doivent pas donner de motif pour cette décision. Ils ne doivent pas non plus payer d’indemnité à l’autre partie à condition de résilier le contrat au moins six mois avant l’échéance."
    }
   ],
   "avocats": [
    "fauconval",
    "bayet",
    "colot",
    "pierard"
   ],
   "sous_matieres": [
    {
     "titre": "Litiges Locatifs",
     "accroche_situation": "Je suis propriétaire ou locataire d'un immeuble. L'exécution du contrat de bail est compliquée et il y a des arriérés de loyer.",
     "resume": "Le droit du bail est une matière qui s’avère plus complexe et technique qu’elle ne le parait dès lors qu’elle est strictement encadrée par la loi pour protéger plus largement le droit à un logement décent.",
     "url": "https://www.avocatsheger.be/litiges-locatifs/"
    },
    {
     "titre": "Conflits de Voisinage",
     "accroche_situation": "Je suis en conflit avec mon voisin et je subis un trouble excessif de voisinage.",
     "resume": "De nombreuses situations peuvent être sources d’un conflit de voisinage car elles constituent un trouble excessif de voisinage qui rompt l’équilibre normal des propriétés, ou parce qu’elles résultent d’une faute qui cause un dommage.",
     "url": "https://www.avocatsheger.be/conflits-de-voisinage/"
    },
    {
     "titre": "Chasse et Dégâts de Gibier",
     "accroche_situation": "Je suis confronté à des dégâts de gibier, soit comme chasseur, soit comme agriculteur ou particulier.",
     "resume": "Que vous soyez chasseur, cultivateur ou simple riverain de territoires de chasse, vous pouvez être confronté à des dégâts de gibier, soit pour en être victime, soit pour en devoir supporter la responsabilité.",
     "url": "https://www.avocatsheger.be/chasse-et-degats-de-gibier/"
    }
   ]
  },
  {
   "id": "famille",
   "nom": "Droit de la famille",
   "nomenclature": null,
   "public": "particuliers",
   "resume": "Une situation familiale difficile est souvent le résultat d’une histoire compliquée. La séparation ou le divorce des parents suscite dès lors de nombreuses questions qui sont portées devant le Tribunal de la Famille.",
   "situations": [
    "Je souhaiterais me séparer mais je ne connais pas mes droits.",
    "Un héritage me revient mais je suis en conflit avec mes proches.",
    "Mon enfant fait l'objet de mesures protectionnelles du Juge de la Jeunesse."
   ],
   "faq": [
    {
     "q": "Comment calculer une part contributive aux frais ordinaires d’entretien et d’éducation des enfants ?",
     "r": "Le calcul de la part contributive aux frais ordinaires d’entretien et d’éducation des enfants peut varier en fonction de plusieurs facteurs."
    },
    {
     "q": "Comment divorcer ?",
     "r": "Vous voulez divorcer mais vous ignorez les procédures existantes ? Quelles sont vos options et quelle procédure est préférable dans votre cas ? Quid si votre conjoint refuse de divorcer, pour quelle procédure opter dans ce cas ? Que signifie exactement la « désunion irrémédiable » ? Vous êtes d’accord avec votre conjoint sur le principe du divorce mais pas sur les modalités, que faire ?"
    },
    {
     "q": "Comment divorcer par consentement mutuel ?",
     "r": "Pour divorcer par consentement mutuel, les époux doivent se mettre d’accord sur toutes les conséquences du divorce sur le plan patrimonial et personnel ainsi que sur les conséquences en termes de pension alimentaire après le divorce, à la fois pour eux-mêmes et pour les enfants qu’ils ont en commun."
    },
    {
     "q": "Comment divorcer pour cause de désunion irrémédiable ?",
     "r": "Pour obtenir un divorce pour cause de désunion irrémédiable, les époux doivent justifier que leur mariage est en état de rupture durable, ce qui signifie que la relation conjugale est irrémédiablement altérée et qu’il n’est plus possible de la restaurer."
    },
    {
     "q": "Comment évaluer le montant de la pension alimentaire après divorce ?",
     "r": "La pension alimentaire due en vertu de l’article 301 du Code civil n’est pas fixée essentiellement en fonction du train de vie des époux durant la vie commune, de sorte qu’il est possible d’apprécier la dégradation significative de la situation économique de l’époux dans le besoin sans connaître avec précision le montant des revenus de l’autre époux pendant la vie commune."
    }
   ],
   "avocats": [
    "pierard"
   ],
   "sous_matieres": [
    {
     "titre": "Divorces et Séparations",
     "accroche_situation": "Je souhaiterais me séparer mais je ne connais pas mes droits.",
     "resume": "Une situation familiale difficile est souvent le résultat d’une histoire compliquée. La séparation ou le divorce des parents suscite dès lors de nombreuses questions qui sont portées devant le Tribunal de la Famille.",
     "url": "https://www.avocatsheger.be/divorces-et-separations/"
    },
    {
     "titre": "Successions",
     "accroche_situation": "Un héritage me revient mais je suis en conflit avec mes proches.",
     "resume": null,
     "url": "https://www.avocatsheger.be/successions/"
    },
    {
     "titre": "Aide et Protection de la Jeunesse",
     "accroche_situation": "Mon enfant fait l'objet de mesures protectionnelles du Juge de la Jeunesse.",
     "resume": null,
     "url": "https://www.avocatsheger.be/aide-et-protection-de-la-jeunesse/"
    }
   ]
  },
  {
   "id": "penal",
   "nom": "Droit pénal",
   "nomenclature": null,
   "public": "les deux",
   "resume": "Au terme d’une information répressive menée par le Parquet du Procureur du Roi ou d’une instruction qui s’est clôturée par une ordonnance de renvoi, le Tribunal correctionnel est compétent pour juger les délits.",
   "situations": [
    "Je suis cité à comparaître ou renvoyé devant le Tribunal Correctionnel.",
    "Je suis en détention préventive et comparais régulièrement devant la Chambre du Conseil.",
    "J'ai commis un crime susceptible d'être renvoyé devant la Cour d'Assises.",
    "Je dirige une société et il m'est reproché des infractions financières : blanchiment, détournement, abus de confiance, etc."
   ],
   "faq": [
    {
     "q": "Comment obtenir l’effacement ou la réhabilitation des condamnations inscrites au casier judiciaire ?",
     "r": "Vous devez en principe avoir subi la peine privative de liberté qui a été prononcée et/ou avoir payé l’amende qui a été infligée et satisfaire à l’obligation de restitution, de dommages-intérêts et de paiement des frais définie dans le jugement. Si la peine ne peut plus être exécutée pour cause de prescription, cette prescription ne peut pas vous être imputée;"
    },
    {
     "q": "Comment se constituer partie civile ?",
     "r": "Si vous avez été victime d’une infraction pénale et que vous avez subi un dommage, vous devez vous constituer partie civile. Le fait de vous constituer partie civile vous donne également un certain nombre de droits spécifiques dans le cadre d’une instruction et dans le cadre de l’exécution de la peine."
    },
    {
     "q": "Comment se déroule une audience devant le Tribunal correctionnel ?",
     "r": "Au terme d’une information répressive menée par le Parquet du Procureur du Roi ou d’une instruction qui s’est clôturée par une ordonnance de renvoi."
    },
    {
     "q": "Comment se déroule une Cour d’assise ?",
     "r": "Il appartient à la Chambre des mises en accusation de renvoyer un inculpé devant une Cour d’assises qui est seule compétente pour connaître des crimes (comme le meurtre, le viol), des délits politiques et des délits de presse (sauf les délits de presse inspirés par le racisme ou la xénophobie)."
    },
    {
     "q": "Existe-t-il une responsabilité pénale de la personne morale en cas d’infractions au Code de la Route ?",
     "r": "L’article 5 du Code pénal, inséré par la loi du 4 mai 1999, instaure une responsabilité pénale propre des personnes morales, distincte et autonome de celle des personnes physiques qui ont agi pour la personne morale ou qui ont omis de le faire; cette disposition a pour conséquence que l’article 67ter de la loi du 16 mars 1968 relative à la police de la circulation routière est implicitement modifié en ce sens que l’infraction qu’il prévoit peut être mise à charge de la personne morale et/ou de la personne physique."
    }
   ],
   "avocats": [],
   "sous_matieres": [
    {
     "titre": "Tribunal Correctionnel",
     "accroche_situation": "Je suis cité à comparaître ou renvoyé devant le Tribunal Correctionnel.",
     "resume": "Au terme d’une information répressive menée par le Parquet du Procureur du Roi ou d’une instruction qui s’est clôturée par une ordonnance de renvoi, le Tribunal correctionnel est compétent pour juger les délits.",
     "url": "https://www.avocatsheger.be/tribunal-correctionnel/"
    },
    {
     "titre": "Détention Préventive",
     "accroche_situation": "Je suis en détention préventive et comparais régulièrement devant la Chambre du Conseil.",
     "resume": null,
     "url": "https://www.avocatsheger.be/detention-preventive/"
    },
    {
     "titre": "Cour d’Assises",
     "accroche_situation": "J'ai commis un crime susceptible d'être renvoyé devant la Cour d'Assises.",
     "resume": null,
     "url": "https://www.avocatsheger.be/cour-dassises/"
    },
    {
     "titre": "Droit Pénal Finacier",
     "accroche_situation": "Je dirige une société et il m'est reproché des infractions financières : blanchiment, détournement, abus de confiance, etc.",
     "resume": null,
     "url": "https://www.avocatsheger.be/droit-penal-finacier/"
    }
   ]
  },
  {
   "id": "entreprises",
   "nom": "Obligations professionnelles : créances et contrats",
   "nomenclature": null,
   "public": "entreprises",
   "resume": "Par les temps qui courent, qui n’a jamais été confronté à un client récalcitrant qui tarde ou refuse de payer votre ou vos factures ?",
   "situations": [
    "Certains clients ne paient pas mes factures et mettent mon entreprise en difficulté.",
    "Je souhaiterais éditer un contrat ou revoir mes conditions générales."
   ],
   "faq": [
    {
     "q": "Comment introduire une procédure de récupération de créances ?",
     "r": "La procédure de récupération de créances permet aux créanciers de récupérer les sommes d’argent qui leur sont dues par un débiteur en cas de non-paiement."
    },
    {
     "q": "Comment recouvrer une créance ?",
     "r": "La première étape consiste à adresser un courrier recommandé de mise en demeure de régler la facture endéans un délai imparti."
    },
    {
     "q": "Qu’est-ce qu’une créance impayée ?",
     "r": "Une créance impayée est une somme d’argent due à un créancier par un débiteur qui n’a pas été réglée à la date d’échéance convenue."
    },
    {
     "q": "Vos factures restent impayées par vos clients ?",
     "r": "Vous êtes commerçant ou un professionnel offrant des biens et services en vente ? Certains de vos clients persistent à ne pas vouloir régler vos factures ? Le montant de vos créances ne cesse d’augmenter ?"
    }
   ],
   "avocats": [
    "bayet"
   ],
   "sous_matieres": [
    {
     "titre": "Récupération de Créances",
     "accroche_situation": "Certains clients ne paient pas mes factures et mettent mon entreprise en difficulté.",
     "resume": "Par les temps qui courent, qui n’a jamais été confronté à un client récalcitrant qui tarde ou refuse de payer votre ou vos factures ?",
     "url": "https://www.avocatsheger.be/recuperation-de-creances/"
    },
    {
     "titre": "Contrats et Conditions Générales",
     "accroche_situation": "Je souhaiterais éditer un contrat ou revoir mes conditions générales.",
     "resume": "Vous êtes une entreprise de vente de biens ou de fourniture de services : il est essentiel d’encadrer juridiquement vos activités afin que celles-ci soient pérennes !",
     "url": "https://www.avocatsheger.be/contrats-et-conditions-generales/"
    }
   ]
  }
 ],
 "services": [
  {
   "titre": "Défense pénale et civile",
   "texte": "Que ce soit dans une procédure pénale ou civile, nous établissons ensemble une stratégie pour défendre au mieux vos intérêts avec rigueur et probité:",
   "questions": [
    "Quels sont les points de droit et les circonstances de la cause à évoquer ?",
    "Comment articuler une stratégie de défense ?",
    "Quelles sont les opportunités procédurales à envisager ?",
    "Comment mettre à exécution une décision judiciaire ?"
   ]
  },
  {
   "titre": "Étude des responsabilités",
   "texte": "Nous disposons d’une expertise particulière en droit des assurances et des responsabilités afin de pouvoir vous offrir à chaque fois un avis juridique circonstancié sur les chances d’obtenir gain de cause dans le cadre d’une procédure civile ou pénale :",
   "questions": [
    "Puis-je contester une infraction qui m’est reprochée ?",
    "Qui est responsable de l’accident de la circulation ?",
    "L’erreur médicale dont je suis victime est-elle établie ?",
    "Les travaux de construction ou de rénovation sont-ils affectés d’un défaut de conception ou d’exécution dans les règles de l’art ?",
    "La faute contractuelle ou extra-contractuelle est-elle démontrée ?",
    "Y-a-t-il un manquement dans les obligations du contrat de bail ?"
   ]
  },
  {
   "titre": "Évaluation des dommages",
   "texte": "Lorsque les responsabilités sont établies, nous évaluons vos dommages matériels et corporels par la mise oeuvre d’expertises amiables ou judiciaires :",
   "questions": [
    "Quels sont les dommages matériels ou corporels à identifier ?",
    "Comment justifier leur existence ?",
    "Comment les évaluer de manière incontestable ?",
    "Comment mettre en place une expertise ?",
    "Quelle est l’opportunité d’une expertise amiable ou judiciaire ?"
   ]
  },
  {
   "titre": "Indemnisation des préjudices",
   "texte": "Aussitôt que vos dommages matériels ou corporels ont été identifiés et évalués, nous calculons le montants de vos indemnités et établissons un décompte de votre indemnisation :",
   "questions": [
    "Comment calculer votre dommage purement matériel et vos troubles de jouissance ?",
    "Comment valoriser votre dommage moral et vos incapacités ménagères et économiques ?",
    "Comment comptabiliser d’autres préjudices particuliers (d’agrément, sexuel, etc.) ?"
   ]
  }
 ],
 "honoraires": {
  "methode": "mixte",
  "convention": "Notre mandat se matérialise en toute transparence dans le cadre d'une convention d'honoraires.",
  "taux_horaire_indicatif": "125 € HTVA (taux de base, majoration de 50 % maximum pour des prestations exceptionnelles)",
  "proportionnel": [
   [
    "0 à 6.500 €",
    "15 %"
   ],
   [
    "6.501 à 50.000 €",
    "12 %"
   ],
   [
    "50.001 à 125.000 €",
    "10 %"
   ],
   [
    "125.001 à 250.000 €",
    "8 %"
   ],
   [
    "plus de 250.000 €",
    "6 %"
   ]
  ],
  "abonnement": "Si un volume important et régulier de dossiers sont confiés, il est parfaitement envisageable d’établir également des conditions particulières de calcul des honoraires pour un nombre garanti d’heures ou de dossiers.",
  "premier_rdv": {
   "duree_min": null,
   "cout": null
  },
  "forfaits": [
   {
    "objet": "Dossiers comportant peu d’aléas (excès de vitesse, défense pénale simple, avis juridique, etc.)",
    "prix": null
   }
  ],
  "provision": null,
  "tva": "21 %",
  "frais": "Ouverture et archivage d’un dossier : 50 € par dossier ; correspondances : 10 € par page dactylographiée ; déplacements : 0,50 € par kilomètre (HTVA)",
  "debours": "Les débours sont constitués des avances effectuées à votre place pour honorer les tiers : actes d’huissier, droits de greffe payés aux tribunaux, frais d’expertise, certificats délivrés par les administrations communales, etc.",
  "indemnite_procedure": null,
  "protection_juridique": true,
  "protection_juridique_texte": "Votre contrat d’assurance comprend peut-être une protection juridique qui prend en charge les frais d’avocat. Si tel est le cas, il vous suffit de communiquer à votre assureur le nom et les coordonnées de l’avocat que vous avez librement choisi.",
  "aide_juridique": null
 },
 "rendez_vous": {
  "modes": [
   "cabinet"
  ],
  "delai": null,
  "documents": [
   "Votre carte d’identité",
   "Les courriers, citations ou jugements reçus",
   "Le contrat ou le constat concerné",
   "Les références de votre assurance protection juridique"
  ],
  "etapes": [
   {
    "titre": "Vous prenez contact",
    "texte": "Par téléphone, par e-mail ou via le formulaire.",
    "placeholder": true,
    "illustratif": true
   },
   {
    "titre": "Le cabinet vérifie l’absence de conflit d’intérêts",
    "texte": "Le nom de la partie adverse est demandé avant tout échange sur le fond.",
    "placeholder": true,
    "illustratif": true
   },
   {
    "titre": "Premier rendez-vous au cabinet",
    "texte": "La situation, les options et le mode de calcul des honoraires sont passés en revue.",
    "placeholder": true,
    "illustratif": true
   }
  ],
  "formulaire": [
   "profil",
   "matiere",
   "urgence",
   "date_audience",
   "partie_adverse",
   "assurance",
   "message",
   "creneaux"
  ],
  "lien_externe": null,
  "documents_statut": {
   "placeholder": true,
   "illustratif": true
  }
 },
 "publications": [
  {
   "titre": "L’alcool et le consentement en droit civil",
   "date": null,
   "annee": 2021,
   "auteur": "fauconval",
   "matiere": "circulation",
   "resume": "In S. Gilson (dir.), L’alcool et le droit, Anthemis, 2021, pp. 35-46",
   "url": null
  },
  {
   "titre": "La responsabilité médicale, essai de synthèse (coauteur)",
   "date": null,
   "auteur": "bayet",
   "matiere": "responsabilite-medicale",
   "resume": null,
   "url": null
  }
 ],
 "acces": {
  "palais_justice": null,
  "parking": null,
  "transports": null,
  "pmr": null,
  "texte_client": "L’association HEGER est idéalement situé dans le centre de Namur à quelques pas du Palais de Justice. Outre l’accès aisé par les transports en commun, cette situation lui permet aussi de réduire considérablement les coûts liés à ses déplacements.",
  "juridictions": [
   "Namur",
   "Dinant",
   "Huy",
   "Wavre",
   "Nivelles",
   "Charleroi",
   "Mons",
   "Liège",
   "Bruxelles",
   "Marche",
   "Neufchâteau",
   "Arlon"
  ],
  "etranger": [
   "Luxembourg",
   "France"
  ]
 },
 "mentions": {
  "assurance_rc": null,
  "ordre": "Barreau de Namur",
  "deontologie_url": "https://avocats.be",
  "confidentialite": "https://www.avocatsheger.be/vie-privee-et-conditions-dutilisation-du-site-web/"
 },
 "avis": {
  "note": null,
  "nombre": null,
  "source": null,
  "date": null
 }
};

export const placeholders: Record<string, Statut> = {
 "cabinet.fondation": {
  "placeholder": true
 },
 "cabinet.langues": {
  "placeholder": true
 },
 "cabinet.adresse.geo": {
  "placeholder": true
 },
 "cabinet.telephone_urgence": {
  "placeholder": true
 },
 "avocats.0.langues": {
  "placeholder": true
 },
 "avocats.0.titres": {
  "placeholder": true
 },
 "avocats.0.email": {
  "placeholder": true
 },
 "avocats.1.langues": {
  "placeholder": true
 },
 "avocats.1.titres": {
  "placeholder": true
 },
 "avocats.1.publications": {
  "placeholder": true
 },
 "avocats.1.email": {
  "placeholder": true
 },
 "avocats.2.langues": {
  "placeholder": true
 },
 "avocats.2.titres": {
  "placeholder": true
 },
 "avocats.2.publications": {
  "placeholder": true
 },
 "avocats.2.email": {
  "placeholder": true
 },
 "avocats.3.inscription": {
  "placeholder": true
 },
 "avocats.3.langues": {
  "placeholder": true
 },
 "avocats.3.titres": {
  "placeholder": true
 },
 "avocats.3.publications": {
  "placeholder": true
 },
 "avocats.3.photo": {
  "placeholder": true
 },
 "avocats.3.email": {
  "placeholder": true
 },
 "avocats.4.inscription": {
  "placeholder": true
 },
 "avocats.4.langues": {
  "placeholder": true
 },
 "avocats.4.titres": {
  "placeholder": true
 },
 "avocats.4.publications": {
  "placeholder": true
 },
 "avocats.4.photo": {
  "placeholder": true
 },
 "avocats.4.email": {
  "placeholder": true
 },
 "matieres.0.nomenclature": {
  "placeholder": true
 },
 "matieres.0.sous_matieres.2.accroche_situation": {
  "placeholder": true
 },
 "matieres.0.sous_matieres.2.resume": {
  "placeholder": true
 },
 "matieres.1.nomenclature": {
  "placeholder": true
 },
 "matieres.2.nomenclature": {
  "placeholder": true
 },
 "matieres.3.nomenclature": {
  "placeholder": true
 },
 "matieres.3.sous_matieres.3.resume": {
  "placeholder": true
 },
 "matieres.4.nomenclature": {
  "placeholder": true
 },
 "matieres.5.nomenclature": {
  "placeholder": true
 },
 "matieres.6.nomenclature": {
  "placeholder": true
 },
 "matieres.6.sous_matieres.1.resume": {
  "placeholder": true
 },
 "matieres.6.sous_matieres.2.resume": {
  "placeholder": true
 },
 "matieres.7.nomenclature": {
  "placeholder": true
 },
 "matieres.7.avocats": {
  "placeholder": true
 },
 "matieres.7.sous_matieres.1.resume": {
  "placeholder": true
 },
 "matieres.7.sous_matieres.2.resume": {
  "placeholder": true
 },
 "matieres.7.sous_matieres.3.resume": {
  "placeholder": true
 },
 "matieres.8.nomenclature": {
  "placeholder": true
 },
 "honoraires.premier_rdv.duree_min": {
  "placeholder": true
 },
 "honoraires.premier_rdv.cout": {
  "placeholder": true
 },
 "honoraires.forfaits.0.prix": {
  "placeholder": true
 },
 "honoraires.provision": {
  "placeholder": true
 },
 "honoraires.indemnite_procedure": {
  "placeholder": true
 },
 "honoraires.aide_juridique": {
  "placeholder": true
 },
 "rendez_vous.delai": {
  "placeholder": true
 },
 "rendez_vous.etapes.0": {
  "placeholder": true,
  "illustratif": true
 },
 "rendez_vous.etapes.1": {
  "placeholder": true,
  "illustratif": true
 },
 "rendez_vous.etapes.2": {
  "placeholder": true,
  "illustratif": true
 },
 "rendez_vous.lien_externe": {
  "placeholder": true
 },
 "publications.0.date": {
  "placeholder": true
 },
 "publications.0.url": {
  "placeholder": true
 },
 "publications.1.date": {
  "placeholder": true
 },
 "publications.1.resume": {
  "placeholder": true
 },
 "publications.1.url": {
  "placeholder": true
 },
 "acces.palais_justice": {
  "placeholder": true
 },
 "acces.parking": {
  "placeholder": true
 },
 "acces.transports": {
  "placeholder": true
 },
 "acces.pmr": {
  "placeholder": true
 },
 "mentions.assurance_rc": {
  "placeholder": true
 },
 "avis.note": {
  "placeholder": true
 },
 "avis.nombre": {
  "placeholder": true
 },
 "avis.source": {
  "placeholder": true
 },
 "avis.date": {
  "placeholder": true
 },
 "rendez_vous.documents": {
  "placeholder": true,
  "illustratif": true
 }
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
 "photos/gregory-de-fauconval.webp": {
  "largeur": 390,
  "hauteur": 520
 },
 "photos/marie-luce-bayet.webp": {
  "largeur": 390,
  "hauteur": 520
 },
 "photos/isabelle-laloux.webp": {
  "largeur": 390,
  "hauteur": 520
 },
 "photos/cecile-vranckx.webp": {
  "largeur": 390,
  "hauteur": 520
 },
 "photos/cabinet-secretariat.webp": { "largeur": 307, "hauteur": 410 },
 "photos/cabinet-equipe.webp": { "largeur": 307, "hauteur": 410 },
 "photos/emmanuelle-van-helleputte.webp": {
  "largeur": 172,
  "hauteur": 172
 }
};

export const description = `${site.cabinet.nom}, avocats au barreau de ${site.cabinet.barreau} : domaines d'activité, équipe, honoraires et prise de rendez-vous.`;
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const telHref = () => `tel:${site.cabinet.telephone.replace(/[^+\d]/g, '')}`;

/* ------------------------------------------------------------------ Gabarit d02 « Phrase et réponse » */
export interface Memo { titre: string; matiere: string; url: string }
/** Mémos et questions publiés par le cabinet (liens vers son site). */
export const memos: Memo[] = [
 {
  "titre": "Comment déterminer les dommages ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/accident-de-la-circulation-comment-evaluer-les-dommages/"
 },
 {
  "titre": "Comment évaluer les préjudices ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/accident-de-la-circulation-comment-evaluer-les-prejudices/"
 },
 {
  "titre": "Quels sont les préjudices corporels indemnisables ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/accident-de-la-circulation-quels-sont-les-prejudices-corporels-indemnisables/"
 },
 {
  "titre": "Qu’est-ce que la capitalisation du dommage corporel ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-capitalisation-du-dommage-corporel/"
 },
 {
  "titre": "Qu’est-ce que le préjudice ménager indemnisable ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-le-prejudice-menager-indemnisable/"
 },
 {
  "titre": "Qu’est-ce que le pretium doloris dans l’indemnisation des préjudices corporels ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-le-pretium-doloris-dans-lindemnisation-des-prejudices-corporels/"
 },
 {
  "titre": "Votre exploitation ou votre activité professionnelle est responsable du dommage causé à un tiers ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/votre-exploitation-ou-votre-activite-professionnelle-est-responsable-du-dommage-cause-a-un-tiers/"
 },
 {
  "titre": "Votre immeuble a subi un incendie ou a causé des dommages ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/votre-immeuble-a-subi-un-incendie-ou-a-cause-des-dommages/"
 },
 {
  "titre": "Vous avez causé un dommage à un tiers ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-cause-un-dommage-a-un-tiers/"
 },
 {
  "titre": "Vous avez été victime d’importants dommages corporels ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-victime-dimportants-dommages-corporels/"
 },
 {
  "titre": "Vous avez subi des dommages ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-subi-des-dommages/"
 },
 {
  "titre": "Vous avez subi un dommage en raison d’une faute commise par un tiers ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-subi-un-dommage-en-raison-dune-faute-commise-par-un-tiers/"
 },
 {
  "titre": "Comment calculer une part contributive aux frais ordinaires d’entretien et d’éducation des enfants ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-calculer-une-part-contributive-aux-frais-ordinaires-dentretien-et-deducation-des-enfants/"
 },
 {
  "titre": "Comment divorcer ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-divorcer/"
 },
 {
  "titre": "Comment divorcer par consentement mutuel ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-divorcer-par-consentement-mutuel/"
 },
 {
  "titre": "Comment divorcer pour cause de désunion irrémédiable ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-divorcer-pour-cause-de-desunion-irremediable/"
 },
 {
  "titre": "Comment évaluer le montant de la pension alimentaire après divorce ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-evaluer-le-montant-de-la-pension-alimentaire-apres-divorce/"
 },
 {
  "titre": "Comment liquider une succession ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-liquider-une-succession/"
 },
 {
  "titre": "Comment qualifier les donation reçues ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-qualifier-les-donation-recues/"
 },
 {
  "titre": "Faut-il rétrocéder la moitié des allocations familiales dans le cadre d’un hébergement égalitaire ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/faut-il-retroceder-la-moitie-des-allocations-familiales-dans-le-cadre-dun-hebergement-egalitaire/"
 },
 {
  "titre": "Peut-on accepter une succession sous bénéfice d’inventaire ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/peut-on-accepter-une-succession-sous-benefice-dinventaire/"
 },
 {
  "titre": "Quelle différence entre un secours alimentaire et une pension alimentaire après divorce ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelle-difference-entre-un-secours-alimentaire-et-une-pension-alimentaire-apres-divorce/"
 },
 {
  "titre": "Quelles sont les compétences du Tribunal de la Famille ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-du-tribunal-de-la-famille/"
 },
 {
  "titre": "Quelles sont les compétences du Tribunal de la Jeunesse ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-du-tribunal-de-la-jeunesse/"
 },
 {
  "titre": "Quelles sont les mesures urgentes et provisoires prononcées par le Tribunal de la Famille en cas de séparation ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-mesures-urgentes-et-provisoires-prononcees-par-le-tribunal-de-la-famille-en-cas-de-separation/"
 },
 {
  "titre": "Qu’est-ce que la suspension du prononcé de la condamnation ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-suspension-du-prononce-de-la-condamnation/"
 },
 {
  "titre": "Qu’est-ce que le divorce pour cause de désunion irrémédiable ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-le-divorce-pour-cause-de-desunion-irremediable/"
 },
 {
  "titre": "Qu’est-ce qu’une pension alimentaire après divorce ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quune-pension-alimentaire-apres-divorce/"
 },
 {
  "titre": "Votre enfant est en danger ou a commis une infraction ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/votre-enfant-est-en-danger-ou-a-commis-une-infraction/"
 },
 {
  "titre": "Votre enfant mineur doit comparaitre devant le Juge de la Jeunesse ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/votre-enfant-mineur-doit-comparaitre-devant-le-juge-de-la-jeunesse/"
 },
 {
  "titre": "Vous ou vos enfants avez causé un dommage à un tiers ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/vous-ou-vos-enfants-avez-cause-un-dommage-a-un-tiers/"
 },
 {
  "titre": "Vous souhaitez divorcer ou vous séparer ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/vous-souhaitez-divorcer-ou-vous-separer/"
 },
 {
  "titre": "Comment démontrer l’insalubrité d’un logement loué ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-demontrer-linsalubrite-dun-logement-loue/"
 },
 {
  "titre": "Comment établir un état des lieux de sortie ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-etablir-un-etat-des-lieux-de-sortie/"
 },
 {
  "titre": "Comment introduire une demande d’expulsion en droit du bail  ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-introduire-une-demande-dexpulsion-en-droit-du-bail/"
 },
 {
  "titre": "Comment mettre fin à un bail de courte durée ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-mettre-fin-a-un-bail-de-courte-duree/"
 },
 {
  "titre": "Comment mettre fin à un bail de longue durée ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-mettre-fin-a-un-bail-de-longue-duree/"
 },
 {
  "titre": "Comment récupérer les arriérés de loyer d’un locataire ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-recuperer-les-arrieres-de-loyer-dun-locataire/"
 },
 {
  "titre": "Comment résilier un contrat de bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-resilier-un-contrat-de-bail-en-droit-belge/"
 },
 {
  "titre": "Comment résoudre un conflit entre bailleur et locataire ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-resoudre-un-conflit-entre-bailleur-et-locataire/"
 },
 {
  "titre": "Le montant des charges, du loyer et de son indexation est-il règlementé ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/le-montant-des-charges-du-loyer-et-de-son-indexation-est-il-reglemente/"
 },
 {
  "titre": "Quelles sont les obligations contractuelles du bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-contractuelles-du-bail/"
 },
 {
  "titre": "Quelles sont les obligations du bailleur  ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-du-bailleur/"
 },
 {
  "titre": "Quelles sont les obligations du locataire ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-du-locataire/"
 },
 {
  "titre": "Qu’est-ce que la sous-location ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-sous-location/"
 },
 {
  "titre": "Qu’est-ce qu’un contrat de bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-contrat-de-bail/"
 },
 {
  "titre": "Qu’est-ce qu’un contrat de bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-contrat-de-bail-2/"
 },
 {
  "titre": "Votre territoire de chasse est à l’origine de dégâts de gibier ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/votre-territoire-de-chasse-est-a-lorigine-de-degats-de-gibier/"
 },
 {
  "titre": "Vous avez souscrit à un bail commercial ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-souscrit-a-un-bail-commercial/"
 },
 {
  "titre": "Vous avez subi des dégâts de gibier ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-subi-des-degats-de-gibier/"
 },
 {
  "titre": "Vous êtes propriétaire ou locataire d’un bien ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-proprietaire-ou-locataire-dun-bien/"
 },
 {
  "titre": "Vous êtes victime d’un trouble de voisinage ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-victime-dun-trouble-de-voisinage/"
 },
 {
  "titre": "Comment déterminer une faute médicale ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/comment-determiner-une-faute-medicale/"
 },
 {
  "titre": "Comment se déroule une expertise médicale judiciaire ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-deroule-une-expertise-medicale-judiciaire/"
 },
 {
  "titre": "Qu’est-ce que la responsabilité médicale en Belgique ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-responsabilite-medicale-en-belgique/"
 },
 {
  "titre": "Vous avez été victime d’une faute médicale ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-victime-dune-faute-medicale/"
 },
 {
  "titre": "Vous avez été victime d’une faute médicale ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-victime-dune-faute-medicale-2/"
 },
 {
  "titre": "Comment évaluer les dommages en droit de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/comment-evaluer-les-dommages-en-droit-de-la-construction/"
 },
 {
  "titre": "Dans le cadre d’une construction ou d’une rénovation, la stabilité et la solidité de l’immeuble est mise en péril ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/dans-le-cadre-dune-construction-ou-dune-renovation-la-stabilite-et-la-solidite-de-limmeuble-est-mise-en-peril/"
 },
 {
  "titre": "Existe-t-il une assurance obligatoire pour les entrepreneurs ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/existe-t-il-une-assurance-obligatoire-pour-les-entrepreneurs/"
 },
 {
  "titre": "Quelle est la procédure en droit de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelle-est-la-procedure-en-droit-de-la-construction/"
 },
 {
  "titre": "Quelles responsabilités dans le cadre d’une construction ou rénovation d’immeuble ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-responsabilites-dans-le-cadre-dune-construction-ou-renovation-dimmeuble/"
 },
 {
  "titre": "Quelles sont les obligations de l’architecte ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-de-larchitecte/"
 },
 {
  "titre": "Quelles sont les obligations professionnelles de l’architecte ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-professionnelles-de-larchitecte/"
 },
 {
  "titre": "Quelles sont les responsabilités des acteurs de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-responsabilites-des-acteurs-de-la-construction/"
 },
 {
  "titre": "Quels sont les responsabilités en droit de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quels-sont-les-responsabilites-en-droit-de-la-construction-en-belgique/"
 },
 {
  "titre": "Qu’est-ce qu’un défaut de conception de l’architecte ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-defaut-de-conception-de-larchitecte/"
 },
 {
  "titre": "Qu’est-ce qu’un vice de construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-vice-de-construction/"
 },
 {
  "titre": "Comment introduire une procédure de récupération de créances ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/comment-introduire-une-procedure-de-recuperation-de-creances/"
 },
 {
  "titre": "Comment recouvrer une créance ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/comment-recouvrer-une-creance/"
 },
 {
  "titre": "Qu’est-ce qu’une créance impayée ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quune-creance-impayee/"
 },
 {
  "titre": "Vos factures restent impayées par vos clients ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/vos-factures-restent-impayees-par-vos-clients/"
 },
 {
  "titre": "Comment obtenir l’effacement ou la réhabilitation des condamnations inscrites au casier judiciaire ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-obtenir-leffacement-ou-la-rehabilitation-des-condamnations-inscrites-au-casier-judiciaire/"
 },
 {
  "titre": "Comment se constituer partie civile ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-constituer-partie-civile/"
 },
 {
  "titre": "Comment se déroule une audience devant le Tribunal correctionnel ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-deroule-une-audience-devant-le-tribunal-correctionnel/"
 },
 {
  "titre": "Comment se déroule une Cour d’assise ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-deroule-une-cour-dassise/"
 },
 {
  "titre": "Existe-t-il une responsabilité pénale de la personne morale en cas d’infractions au Code de la Route ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/existe-t-il-une-responsabilite-penale-de-la-personne-morale-en-cas-dinfractions-au-code-de-la-route/"
 },
 {
  "titre": "Quel est le rôle du Tribunal d’application des peines (TAP) ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-role-du-tribunal-dapplication-des-peines-tap/"
 },
 {
  "titre": "Quelles sont les affaires traitées par le Tribunal correctionnel ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-affaires-traitees-par-le-tribunal-correctionnel/"
 },
 {
  "titre": "Quelles sont les compétences de la Chambre du Conseil ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-de-la-chambre-du-conseil/"
 },
 {
  "titre": "Quelles sont les compétences de la Chambre du Conseil ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-de-la-chambre-du-conseil-2/"
 },
 {
  "titre": "Quelles sont les peines prononcées par une Cour d’Assises ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-peines-prononcees-par-une-cour-dassises/"
 },
 {
  "titre": "Qu’est-ce que la détention préventive ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-detention-preventive/"
 },
 {
  "titre": "Vous avez été cité à comparaitre du chef d’une infraction pénale ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-cite-a-comparaitre-du-chef-dune-infraction-penale/"
 },
 {
  "titre": "Vous avez été renvoyé devant le Tribunal correctionnel ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-renvoye-devant-le-tribunal-correctionnel/"
 },
 {
  "titre": "Vous êtes en détention préventive ou faites l’objet d’une instruction pénale ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-en-detention-preventive-ou-faites-lobjet-dune-instruction-penale/"
 },
 {
  "titre": "Pourquoi ai-je reçu un Pro Justitia ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/pourquoi-ai-je-recu-un-pro-justitia/"
 },
 {
  "titre": "Que couvre une assurance omnium ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/que-couvre-une-assurance-omnium/"
 },
 {
  "titre": "Quel est le juge compétent en cas d’accident de la route ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-juge-competent-en-cas-daccident-de-la-route/"
 },
 {
  "titre": "Quel est le taux d’alcoolémie autorisé pour un conducteur professionnel ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-taux-dalcoolemie-autorise-pour-un-conducteur-professionnel/"
 },
 {
  "titre": "Quelle différence entre un état d’ivresse et un état d’imprégnation alcoolique ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-difference-entre-un-etat-divresse-et-un-etat-dimpregnation-alcoolique/"
 },
 {
  "titre": "Quelle est la force probante d’un radar automatique ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-est-la-force-probante-dun-radar-automatique/"
 },
 {
  "titre": "Quelle est votre responsabilité dans un accident de la circulation ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-est-votre-responsabilite-dans-un-accident-de-la-circulation/"
 },
 {
  "titre": "Quelle sanction pour avoir circulé en état d’imprégnation alcoolique ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-sanction-pour-avoir-circule-en-etat-dimpregnation-alcoolique/"
 },
 {
  "titre": "Quelles peines peuvent-elles être prononcées par le Tribunal de Police ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelles-peines-peuvent-elles-etre-prononcees-par-le-tribunal-de-police/"
 },
 {
  "titre": "Quelles sont les hypothèses d’une perception immédiate en cas d’infraction au Code de la route ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-hypotheses-dune-perception-immediate-en-cas-dinfraction-au-code-de-la-route/"
 },
 {
  "titre": "Quelles sont les hypothèses, la procédure et la durée d’un retrait immédiat du permis de conduire ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-hypotheses-la-procedure-et-la-duree-dun-retrait-immediat-du-permis-de-conduire/"
 },
 {
  "titre": "Quels sont les critères médicaux relatifs au permis de conduire ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quels-sont-les-criteres-medicaux-relatifs-au-permis-de-conduire/"
 },
 {
  "titre": "Quels sont les exigences pour obtenir le permis de conduire ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quels-sont-les-exigences-pour-obtenir-le-permis-de-conduire/"
 },
 {
  "titre": "Vous avez commis une infraction au Code de la route (excès de vitesse, alcool, accident, délit de fuite, etc.) ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-commis-une-infraction-au-code-de-la-route-exces-de-vitesse-alcool-accident-delit-de-fuite-etc/"
 },
 {
  "titre": "Vous avez été impliqué dans un accident de la circulation ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-implique-dans-un-accident-de-la-circulation/"
 },
 {
  "titre": "Vous avez été impliqué dans un accident de la circulation ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-implique-dans-un-accident-de-la-circulation-2/"
 },
 {
  "titre": "Vous êtes cité à comparaitre devant le Tribunal de Police ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-cite-a-comparaitre-devant-le-tribunal-de-police/"
 },
 {
  "titre": "Quel est le rôle d’une RC incendie ou immeuble ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-role-dune-rc-incendie-ou-immeuble/"
 },
 {
  "titre": "Quel est l’intérêt de disposer d’une assurance protection juridique (défense en justice) ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-linteret-de-disposer-dune-assurance-protection-juridique-defense-en-justice/"
 },
 {
  "titre": "Quelles sont les assurances de RC professionnelles ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-assurances-de-rc-professionnelles/"
 },
 {
  "titre": "Quelles sont les obligations professionnelles du courtier en assurance ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-professionnelles-du-courtier-en-assurance/"
 },
 {
  "titre": "Qu’est-ce que la responsabilité civile ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-responsabilite-civile/"
 },
 {
  "titre": "Qu’est-ce que la responsabilité civile familiale ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-responsabilite-civile-familiale/"
 },
 {
  "titre": "Qu’est-ce qu’une assurance RC immeuble ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quune-assurance-rc-immeuble/"
 },
 {
  "titre": "Votre responsabilité professionnelle est engagée ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/votre-responsabilite-professionnelle-est-engagee/"
 }
];

/** Situation affichée en plein écran (index dans matieres[].situations) et mot cerclé d'une pilule. */
export const accroches: Record<string, { situation: number; pilule: string; avocat: string | null }> = {
  circulation: { situation: 1, pilule: 'accident', avocat: 'fauconval' },
  'dommage-corporel': { situation: 1, pilule: 'réparation', avocat: 'bayet' },
  'responsabilite-medicale': { situation: 0, pilule: 'erreur', avocat: 'van-helleputte' },
  assurances: { situation: 1, pilule: 'assurance', avocat: 'colot' },
  construction: { situation: 0, pilule: 'construction', avocat: 'fauconval' },
  'bail-voisinage': { situation: 1, pilule: 'voisin', avocat: 'pierard' },
  famille: { situation: 0, pilule: 'séparer', avocat: 'pierard' },
  penal: { situation: 0, pilule: 'Correctionnel', avocat: null },
  entreprises: { situation: 1, pilule: 'contrat', avocat: 'bayet' },
};

export interface Portrait { photo: string; nom?: string; alt?: string; legende?: string }

export const d02 = {
  /** Phrase d'ouverture de l'accueil et avocat qui y répond. */
  accueil: { matiere: 'circulation', avocat: 'bayet' },
  /** Initiales affichées dans l'arche quand personne n'est désigné. */
  monogramme: 'HA',
  /** Phrases des pages qui ne portent pas sur une matière (formulations d'interface, pas des faits). */
  phrases: {
    matieres: { texte: 'Je cherche quelqu’un qui comprenne ma situation', pilule: 'situation', avocat: 'bayet' },
    avocats: { texte: 'Je voudrais savoir à qui je vais parler', pilule: 'parler', avocat: 'fauconval' },
    honoraires: { texte: 'Je voudrais savoir combien cela va me coûter', pilule: 'coûter', avocat: null },
    rdv: { texte: 'Je voudrais prendre rendez-vous', pilule: 'rendez-vous', avocat: null },
    contact: { texte: 'Je cherche à vous joindre', pilule: 'joindre', avocat: null },
    mentions: { texte: 'Je voudrais savoir à qui j’ai affaire', pilule: 'affaire', avocat: null },
    introuvable: { texte: 'Cette phrase-là, on ne l’a pas encore entendue', pilule: 'entendue', avocat: null },
  },
  /** Sujet de l'arche des pages sans avocat désigné : un visage ou une photo réelle du cabinet, jamais le monogramme (jury 1, F1). */
  portraits: {
    honoraires: { photo: 'photos/cecile-vranckx.webp', nom: 'Cécile Vranckx', legende: 'Cécile Vranckx, assistante administrative et comptable' },
    rdv: { photo: 'photos/isabelle-laloux.webp', nom: 'Isabelle Laloux', legende: 'Isabelle Laloux, assistante' },
    contact: { photo: 'photos/cabinet-secretariat.webp', alt: 'Le secrétariat du cabinet, à son bureau', legende: 'Le secrétariat du cabinet' },
    mentions: { photo: 'photos/cabinet-equipe.webp', alt: 'Une partie de l’équipe du cabinet devant la bibliothèque', legende: 'L’équipe du cabinet' },
    introuvable: { photo: 'photos/gregory-de-fauconval.webp', nom: 'Grégory de Fauconval', legende: 'Dites-la-nous : nous l’écouterons' },
  } as Record<string, Portrait>,
  /** Données d'exemple (non fournies par le cabinet) : toujours affichées avec la marque « exemple ». */
  exemples: {
    premierRdvDuree: 'Environ 45 minutes',
    premierRdvCout: 'Calculé au taux horaire du cabinet',
    visio: 'Visioconférence',
    disponibilites: ['Matin', 'Après-midi', 'Fin de journée'],
    assuranceRc: 'Assurance RC professionnelle souscrite via le barreau',
  },
  secret: 'N’envoyez aucune pièce ni détail confidentiel avant que le cabinet ait vérifié l’absence de conflit d’intérêts : la demande de rendez-vous ne remplace pas un entretien.',
};

export const avocatParId = (id: string | null | undefined) => site.avocats.find((a) => a.id === id);
export const matiereParId = (id: string) => site.matieres.find((m) => m.id === id);
/** « Me Bayet » à partir du nom complet (les particules sont conservées). */
export const maitre = (a: { nom: string }) => `Me ${a.nom.split(' ').slice(1).join(' ')}`;
export const initiales = (nom: string) => nom.split(' ').filter((m) => /^\p{Lu}/u.test(m)).map((m) => m[0]).join('').slice(0, 2);
export const phraseMatiere = (id: string) => {
  const m = matiereParId(id)!;
  const a = accroches[id];
  return { texte: m.situations[a?.situation ?? 0] ?? m.situations[0], pilule: a?.pilule ?? '', avocat: a?.avocat ?? null };
};
