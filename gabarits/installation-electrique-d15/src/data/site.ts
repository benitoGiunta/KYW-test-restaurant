// GÉNÉRÉ à partir de data/portfolio-installation-electrique/client/donnees.json (modèle : fiche-metier.json, modele_donnees).
// Règle : aucun tarif, délai, prime, certification ou numéro d'agrément inventé. Champ non prouvé : null / [] dans
// `site` et { placeholder: true } dans `nonProuves` ; texte composé par KYW : placeholder: true.

type N<T> = T | null;
export interface Plage { jours: string; heures: string }
export type TypeRealisation = 'depannage' | 'renovation' | 'conformite' | 'neuf' | 'photovoltaique' | 'borne' | 'domotique' | 'securite' | 'tertiaire';
export interface Photo { src: string; alt: string; sujet: string; avant: boolean; placeholder?: boolean }
export interface Donnees {
  entreprise: {
    nom: string; forme: string; bce: string; tva: string; fondee: N<number>; slogan: N<string>;
    adresse: { rue: string; cp: string; commune: string }; telephone: string; email: N<string>;
    horaires_bureau: N<Plage[]>; reseaux: N<{ facebook?: N<string>; instagram?: N<string>; linkedin?: N<string> }>;
    responsable?: string; whatsapp?: string;
  };
  zone: { communes: string[]; rayon_km: N<number>; siege: { lat: number; lng: number }; note?: string };
  urgence: { disponible: N<boolean>; plages: N<Plage[]>; telephone: N<string>; frais_deplacement: N<string>; tarif_urgence: N<string>; consignes: N<string[]> };
  services: { id: string; nom: string; situation: string; resume: string; inclus: string[]; segment: string; delai: N<string>; fourchette: N<string>; photo: N<string> }[];
  conformite: { etapes: { n: number; titre: string; texte: string }[]; organismes_cites: N<string[]>; delai_legal: string; documents: string[]; periodicite_habitation?: string };
  realisations: {
    slug: string; titre: string; commune: N<string>; annee: N<number>; type: TypeRealisation;
    puissance_kwc: N<number>; puissance_borne_kw: N<number>; nb_points: N<number>; materiel: string[];
    contrainte: N<string>; texte: string; photos: Photo[]; illustratif: boolean;
  }[];
  certifications: { nom: string; organisme: string; numero: N<string>; lien_verification: N<string>; preuve: string }[];
  marques: N<{ nom: string; role: string; realisations: string[] }[]>;
  forfaits: N<{ nom: string; a_partir_de: N<string>; inclus: string[]; exclus: string[] }[]>;
  aides: { nom: string; texte: string; lien_officiel: string; verifie_le: string }[];
  methode: { n: number; titre: string; texte: string; duree: N<string> }[];
  methode_portee?: string;
  engagements?: { titre: string; texte: string }[];
  equipe: N<{ nom: string; role: string; specialite: N<string>; photo: N<string> }[]>;
  avis: N<{ texte: string; auteur: string; source: string; date: N<string>; note: N<number> }[]>;
  faq: { q: string; r: string }[];
  maintenance: N<{ nom: string; contenu: string[]; frequence: N<string>; prix_annuel: N<string> }[]>;
  showroom: N<{ adresse: string; horaires: string; texte: string }>;
  recrutement: N<{ poste: string; contrat: string; texte: string }[]>;
  devis: { champs: string[]; delai_reponse: N<string>; visite_technique: N<'gratuite' | 'payante'>; mention?: string };
}

export const site: Donnees = {
  "entreprise": {
    "nom": "Dyvelec",
    "forme": "personne physique",
    "bce": "0711.849.544",
    "tva": "BE 0711.849.544",
    "fondee": 2018,
    "slogan": null,
    "adresse": {
      "rue": "Rue des Inhauts 46",
      "cp": "5021",
      "commune": "Boninne (Namur)"
    },
    "telephone": "+32 468 23 09 94",
    "email": "info@dyvelec.be",
    "horaires_bureau": [
      {
        "jours": "Lundi à vendredi",
        "heures": "7h00 – 18h00"
      },
      {
        "jours": "Samedi et dimanche",
        "heures": "Fermé"
      }
    ],
    "reseaux": {
      "facebook": "https://www.facebook.com/Dyvelec",
      "instagram": "https://instagram.com/dyvelec",
      "linkedin": "https://www.linkedin.com/company/dyvelec/"
    },
    "responsable": "Yves Delecluyse",
    "whatsapp": "https://wa.me/32468230994"
  },
  "zone": {
    "communes": [
      "Namur",
      "Gembloux",
      "Louvain-la-Neuve",
      "Wavre",
      "Rixensart",
      "Overijse",
      "Tervuren",
      "Auderghem",
      "Watermael-Boitsfort",
      "Ixelles",
      "Uccle",
      "Waterloo",
      "Bruxelles"
    ],
    "rayon_km": null,
    "siege": {
      "lat": 50.49674,
      "lng": 4.94177
    },
    "note": "Axe E411 et sud de Bruxelles ; certaines pages citent aussi Liège, Charleroi et le Brabant"
  },
  "urgence": {
    "disponible": true,
    "plages": null,
    "telephone": "+32 468 23 09 94",
    "frais_deplacement": null,
    "tarif_urgence": "à partir de 55 € HTVA",
    "consignes": null
  },
  "services": [
    {
      "id": "depannage",
      "nom": "Dépannage électrique",
      "situation": "Une panne électrique ?",
      "resume": "Recherche de panne et intervention : coupure générale, prises ou interrupteurs défectueux, surchauffe, câblage, panne liée à un appareil.",
      "inclus": [
        "Diagnostic de l'origine de la panne",
        "Devis gratuit et détaillé si des travaux plus importants sont nécessaires"
      ],
      "segment": "depannage",
      "delai": null,
      "fourchette": "à partir de 55 € HTVA",
      "photo": null
    },
    {
      "id": "renovation",
      "nom": "Réparation et rénovation",
      "situation": "Vous rénovez une habitation",
      "resume": "Rénovations électriques et modernisation d'habitations.",
      "inclus": [
        "Remplacement tableau électrique",
        "Modernisation de la distribution électrique",
        "Remplacement de luminaire",
        "Réparation d'interrupteurs"
      ],
      "segment": "renovation",
      "delai": null,
      "fourchette": "à partir de 55 € HTVA",
      "photo": "photos/tableau-electrique.webp"
    },
    {
      "id": "installation",
      "nom": "Installation électrique",
      "situation": "Vous construisez",
      "resume": "Installations neuves, résidentielles ou tertiaires.",
      "inclus": [
        "Installation électrique",
        "Installation tableau électrique",
        "Installation prise électrique",
        "Installation de borne de chargement"
      ],
      "segment": "neuf",
      "delai": null,
      "fourchette": "à partir de 75 € HTVA",
      "photo": null
    },
    {
      "id": "conformite",
      "nom": "Diagnostic et mise en conformité RGIE",
      "situation": "Vente, raccordement ou contrôle négatif",
      "resume": "Contrôles obligatoires, diagnostics et travaux de conformité.",
      "inclus": [
        "Contrôles obligatoires (avant vente, raccordement, etc.)",
        "Diagnostics complets (détection des risques, mise aux normes RGIE)",
        "Travaux de conformité (remplacement de câbles, mise à la terre, etc.)"
      ],
      "segment": "conformite",
      "delai": null,
      "fourchette": "à partir de 150 € HTVA",
      "photo": null
    },
    {
      "id": "bornes",
      "nom": "Bornes de recharge",
      "situation": "Vous roulez à l'électrique",
      "resume": "Bornes pour particuliers, entreprises et copropriétés, en monophasé ou triphasé, avec délestage dynamique.",
      "inclus": [
        "Audit technique",
        "Pose, lignes dédiées, protections et configuration",
        "Schéma unifilaire",
        "Explication de la borne et de l'application",
        "Accès par badge RFID et facturation pour entreprises et copropriétés"
      ],
      "segment": "borne",
      "delai": null,
      "fourchette": null,
      "photo": "photos/borne-easee-poteau.webp"
    },
    {
      "id": "photovoltaique",
      "nom": "Photovoltaïque",
      "situation": "Vous voulez produire votre électricité",
      "resume": "Installation et entretien de panneaux photovoltaïques.",
      "inclus": [
        "Installation",
        "Entretien"
      ],
      "segment": "photovoltaique",
      "delai": null,
      "fourchette": null,
      "photo": "photos/panneaux-toit-plat.webp"
    },
    {
      "id": "batteries",
      "nom": "Batteries domestiques",
      "situation": "Vous voulez consommer votre propre énergie solaire",
      "resume": "Stockage sur installation neuve ou existante (Azimut, SMA, BelUp, Huawei, Growatt).",
      "inclus": [
        "Analyse du profil de consommation",
        "Pose et raccordement",
        "Configuration et suivi"
      ],
      "segment": "photovoltaique",
      "delai": null,
      "fourchette": null,
      "photo": null
    },
    {
      "id": "domotique",
      "nom": "Domotique",
      "situation": "Vous voulez piloter la maison",
      "resume": "Niko Home Control II, Loxone, Qbus et solutions sans fil Zigbee pour l'existant.",
      "inclus": [
        "Installation",
        "Programmation",
        "Dépannage"
      ],
      "segment": "domotique",
      "delai": null,
      "fourchette": null,
      "photo": "photos/tableau-domotique.webp"
    },
    {
      "id": "tertiaire",
      "nom": "Électricité tertiaire et bureaux",
      "situation": "Bureaux, commerces, showrooms, cabinets",
      "resume": "Installation et rénovation tertiaires, dont cabinets médicaux, dentaires, vétérinaires, kinés et pharmacies.",
      "inclus": [
        "Étude de puissance",
        "Tableaux divisionnaires",
        "Éclairage de magasin et de bureaux",
        "Maintenance et SAV"
      ],
      "segment": "tertiaire",
      "delai": null,
      "fourchette": null,
      "photo": "photos/spots-bureau.webp"
    },
    {
      "id": "cablage",
      "nom": "Câblage structuré et Wi-Fi",
      "situation": "Votre réseau informatique",
      "resume": "Câblage RJ45, fibre, baies de brassage et bornes Wi-Fi.",
      "inclus": [
        "Étude technique",
        "Câblage Cat 6, 7 et 8",
        "Tests et certificats",
        "Bornes Wi-Fi"
      ],
      "segment": "tertiaire",
      "delai": null,
      "fourchette": null,
      "photo": "photos/rack-informatique.webp"
    },
    {
      "id": "videosurveillance",
      "nom": "Vidéosurveillance",
      "situation": "Vous voulez surveiller vos locaux ou votre maison",
      "resume": "Caméras Hikvision, Dahua et Ubiquiti.",
      "inclus": [
        "Étude personnalisée",
        "Installation",
        "Formation",
        "Maintenance"
      ],
      "segment": "securite",
      "delai": null,
      "fourchette": null,
      "photo": null
    },
    {
      "id": "parlophonie",
      "nom": "Parlophonie et vidéophonie",
      "situation": "Votre parlophone grésille ou vous voulez voir qui sonne",
      "resume": "Installation et dépannage toutes marques, contrôle d'accès.",
      "inclus": [
        "Vidéophonie connectée",
        "Motorisation de portails et barrières",
        "Claviers à codes et badges",
        "Serrures connectées"
      ],
      "segment": "securite",
      "delai": null,
      "fourchette": null,
      "photo": null
    },
    {
      "id": "eclairage",
      "nom": "Éclairage et relamping LED",
      "situation": "Vous remplacez ou créez un éclairage",
      "resume": "Éclairages intérieurs, extérieurs, de mise en valeur et de secours, pour particuliers et entreprises.",
      "inclus": [
        "Calcul de l'économie avec vous",
        "Choix des luminaires"
      ],
      "segment": "renovation",
      "delai": null,
      "fourchette": null,
      "photo": "photos/cour-chateau-annevoie.webp"
    },
    {
      "id": "autoconstruction",
      "nom": "Accompagnement en autoconstruction",
      "situation": "Vous faites l'électricité vous-même",
      "resume": "Accompagnement en 5 étapes, de la conception à la vérification avant contrôle.",
      "inclus": [
        "Visite conseil de 2 heures (99 € HTVA + déplacement)",
        "Plans et schémas (50 à 180 € HTVA)",
        "Livraison du matériel et explications",
        "Visite de contrôle intermédiaire",
        "Vérification finale avant contrôle agréé"
      ],
      "segment": "neuf",
      "delai": null,
      "fourchette": "visite conseil 99 € HTVA + déplacement",
      "photo": null
    }
  ],
  "conformite": {
    "etapes": [
      {
        "n": 1,
        "titre": "Contrôles obligatoires",
        "texte": "Avant vente, avant un nouveau raccordement, après une modification ou extension majeure, ou pour un renforcement de puissance."
      },
      {
        "n": 2,
        "titre": "Diagnostics complets",
        "texte": "Détection des risques, mise aux normes RGIE."
      },
      {
        "n": 3,
        "titre": "Travaux de conformité",
        "texte": "Remplacement de câbles, mise à la terre, etc."
      }
    ],
    "organismes_cites": null,
    "delai_legal": "18 mois à partir de la date de vente si le rapport est négatif",
    "documents": [
      "Rapport de contrôle (vente)",
      "Schéma unifilaire",
      "Données techniques de la borne",
      "Code EAN"
    ],
    "periodicite_habitation": "tous les 25 ans"
  },
  "realisations": [
    {
      "slug": "chateau-annevoie",
      "titre": "Éclairage de la cour du château d'Annevoie",
      "commune": "Annevoie",
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "TEKNA"
      ],
      "contrainte": null,
      "texte": "Éclairage de la cour du château d'Annevoie, appliques TEKNA.",
      "photos": [
        {
          "src": "photos/cour-chateau-annevoie.webp",
          "alt": "Éclairage de la cour du château d'Annevoie",
          "sujet": "Éclairage de la cour du château d'Annevoie",
          "avant": false
        },
        {
          "src": "photos/applique-tekna.webp",
          "alt": "Applique TEKNA",
          "sujet": "Applique TEKNA",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "chapelle-strip-led",
      "titre": "Strip LED dans une chapelle",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "Strip LED"
      ],
      "contrainte": null,
      "texte": "Éclairage strip LED dans une chapelle.",
      "photos": [
        {
          "src": "photos/led-chapelle.webp",
          "alt": "Éclairage strip LED, chapelle",
          "sujet": "Éclairage strip LED, chapelle",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "bornes-parking",
      "titre": "Bornes Easee dans un parking",
      "commune": null,
      "annee": null,
      "type": "borne",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "Easee"
      ],
      "contrainte": null,
      "texte": "Bornes Easee posées au mur et sur poteau dans un parking.",
      "photos": [
        {
          "src": "photos/bornes-easee-mur-parking.webp",
          "alt": "Bornes Easee murales dans un parking",
          "sujet": "Bornes Easee murales dans un parking",
          "avant": false
        },
        {
          "src": "photos/borne-easee-poteau.webp",
          "alt": "Borne Easee sur poteau",
          "sujet": "Borne Easee sur poteau",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "photovoltaique-toit-plat",
      "titre": "Panneaux photovoltaïques sur toit plat",
      "commune": null,
      "annee": null,
      "type": "photovoltaique",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [],
      "contrainte": null,
      "texte": "Installation photovoltaïque sur toit plat.",
      "photos": [
        {
          "src": "photos/panneaux-toit-plat.webp",
          "alt": "Installation photovoltaïque sur toit plat",
          "sujet": "Installation photovoltaïque sur toit plat",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "tableau-electrique",
      "titre": "Tableau électrique",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [],
      "contrainte": null,
      "texte": "Tableau électrique.",
      "photos": [
        {
          "src": "photos/tableau-electrique.webp",
          "alt": "Tableau électrique",
          "sujet": "Tableau électrique",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "tableau-domotique",
      "titre": "Tableau domotique",
      "commune": null,
      "annee": null,
      "type": "domotique",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [],
      "contrainte": null,
      "texte": "Tableau domotique.",
      "photos": [
        {
          "src": "photos/tableau-domotique.webp",
          "alt": "Tableau domotique",
          "sujet": "Tableau domotique",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "rack-informatique",
      "titre": "Rack informatique",
      "commune": null,
      "annee": null,
      "type": "tertiaire",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [],
      "contrainte": null,
      "texte": "Rack informatique.",
      "photos": [
        {
          "src": "photos/rack-informatique.webp",
          "alt": "Rack informatique",
          "sujet": "Rack informatique",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "eclairage-cuisines",
      "titre": "Éclairage de cuisines",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "Strip LED"
      ],
      "contrainte": null,
      "texte": "Éclairage de cuisine et strip LED.",
      "photos": [
        {
          "src": "photos/eclairage-cuisine.webp",
          "alt": "Éclairage cuisine",
          "sujet": "Éclairage cuisine",
          "avant": false
        },
        {
          "src": "photos/strip-led-cuisine.webp",
          "alt": "Strip LED, éclairage cuisine",
          "sujet": "Strip LED, éclairage cuisine",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "eclairage-magasin",
      "titre": "Strip LED sur un mur de magasin",
      "commune": null,
      "annee": null,
      "type": "tertiaire",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "Strip LED"
      ],
      "contrainte": null,
      "texte": "Éclairage strip LED sur un mur de magasin.",
      "photos": [
        {
          "src": "photos/strip-led-mur-magasin.webp",
          "alt": "Éclairage strip LED, mur de magasin",
          "sujet": "Éclairage strip LED, mur de magasin",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "eclairage-salle-de-bains-wc",
      "titre": "Éclairage LED salle de bains et WC",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "Strip LED"
      ],
      "contrainte": null,
      "texte": "Éclairage LED d'un miroir et strip LED dans un WC.",
      "photos": [
        {
          "src": "photos/eclairage-miroir.webp",
          "alt": "Éclairage LED miroir",
          "sujet": "Éclairage LED miroir",
          "avant": false
        },
        {
          "src": "photos/strip-led-wc.webp",
          "alt": "Strip LED, WC",
          "sujet": "Strip LED, WC",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "spots-bureau",
      "titre": "Spots dans un bureau",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [
        "Spots"
      ],
      "contrainte": null,
      "texte": "Éclairage par spots d'un bureau.",
      "photos": [
        {
          "src": "photos/spots-bureau.webp",
          "alt": "Éclairage spots, bureau",
          "sujet": "Éclairage spots, bureau",
          "avant": false
        }
      ],
      "illustratif": false
    },
    {
      "slug": "suspensions",
      "titre": "Luminaires suspensions",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "puissance_kwc": null,
      "puissance_borne_kw": null,
      "nb_points": null,
      "materiel": [],
      "contrainte": null,
      "texte": "Luminaires suspensions.",
      "photos": [
        {
          "src": "photos/luminaires-suspensions.webp",
          "alt": "Luminaires suspensions",
          "sujet": "Luminaires suspensions",
          "avant": false
        }
      ],
      "illustratif": false
    }
  ],
  "certifications": [],
  "marques": [
    {
      "nom": "Easee",
      "role": "bornes de recharge",
      "realisations": [
        "bornes-parking"
      ]
    },
    {
      "nom": "TEKNA",
      "role": "luminaires",
      "realisations": [
        "chateau-annevoie"
      ]
    },
    {
      "nom": "Smappee",
      "role": "bornes de recharge",
      "realisations": []
    },
    {
      "nom": "Peblar",
      "role": "bornes de recharge",
      "realisations": []
    },
    {
      "nom": "Wallbox",
      "role": "bornes de recharge",
      "realisations": []
    },
    {
      "nom": "Zaptec",
      "role": "bornes de recharge",
      "realisations": []
    },
    {
      "nom": "Azimut",
      "role": "batteries",
      "realisations": []
    },
    {
      "nom": "Huawei",
      "role": "stockage",
      "realisations": []
    },
    {
      "nom": "SMA",
      "role": "stockage",
      "realisations": []
    },
    {
      "nom": "Niko",
      "role": "domotique et appareillage",
      "realisations": []
    },
    {
      "nom": "Loxone",
      "role": "domotique",
      "realisations": []
    },
    {
      "nom": "Qbus",
      "role": "domotique",
      "realisations": []
    },
    {
      "nom": "Hager",
      "role": "marques et catalogues",
      "realisations": []
    },
    {
      "nom": "Schneider Electric",
      "role": "marques et catalogues",
      "realisations": []
    },
    {
      "nom": "Nexans",
      "role": "câbles",
      "realisations": []
    },
    {
      "nom": "Uni-Bright",
      "role": "luminaires",
      "realisations": []
    },
    {
      "nom": "Ubiquiti",
      "role": "réseau et caméras",
      "realisations": []
    },
    {
      "nom": "Cisco",
      "role": "réseau",
      "realisations": []
    },
    {
      "nom": "Zyxel",
      "role": "réseau",
      "realisations": []
    },
    {
      "nom": "Hikvision",
      "role": "vidéosurveillance",
      "realisations": []
    },
    {
      "nom": "Dahua",
      "role": "vidéosurveillance",
      "realisations": []
    }
  ],
  "forfaits": [
    {
      "nom": "Dépannage urgence",
      "a_partir_de": "55 € HTVA",
      "inclus": [
        "Dépannage électrique",
        "Recherche panne électrique"
      ],
      "exclus": []
    },
    {
      "nom": "Réparation & rénovation",
      "a_partir_de": "55 € HTVA",
      "inclus": [
        "Remplacement tableau électrique",
        "Modernisation de la distribution électrique",
        "Remplacement de luminaire",
        "Réparation d'interrupteurs"
      ],
      "exclus": []
    },
    {
      "nom": "Installation électrique",
      "a_partir_de": "75 € HTVA",
      "inclus": [
        "Installation électrique",
        "Installation tableau électrique",
        "Installation prise électrique",
        "Installation de borne de chargement"
      ],
      "exclus": []
    },
    {
      "nom": "Diagnostic & mise en conformité",
      "a_partir_de": "150 € HTVA",
      "inclus": [
        "Contrôle et diagnostic",
        "Remises aux normes"
      ],
      "exclus": []
    }
  ],
  "aides": [],
  "methode": [
    {
      "n": 1,
      "titre": "Audit technique",
      "texte": "Nous vérifions la capacité de votre tableau électrique et de votre raccordement actuel. Nous définissons ensemble l'emplacement idéal de la borne.",
      "duree": null
    },
    {
      "n": 2,
      "titre": "Installation & mise en service",
      "texte": "Pose de la borne, tirage des lignes dédiées, ajout des protections obligatoires (disjoncteurs différentiels spécifiques) et configuration logicielle.",
      "duree": null
    },
    {
      "n": 3,
      "titre": "Formation & réception",
      "texte": "Nous vous montrons comment utiliser votre borne, l'application mobile, et nous vous remettons le dossier technique pour votre assurance.",
      "duree": null
    }
  ],
  "methode_portee": "méthode publiée pour les bornes de recharge uniquement",
  "engagements": [
    {
      "titre": "Transparence des tarifs",
      "texte": "Je vous établirai un devis précis, soit sous la forme d'un forfait global, soit ventilé entre le prix des matériaux et le temps passé."
    },
    {
      "titre": "Réactivité",
      "texte": "Nous priorisons les interventions urgentes pour limiter les désagréments."
    },
    {
      "titre": "Transparence",
      "texte": "Si la panne nécessite des travaux plus importants, nous vous remettons un devis gratuit et détaillé"
    },
    {
      "titre": "Une approche 100 % personnalisée",
      "texte": "Nous adaptons la puissance et le design à vos besoins spécifiques."
    },
    {
      "titre": "Câblage structuré : garantie",
      "texte": "Garantie 5 ans sur les travaux et 2 ans sur les équipements installés (Cisco, Ubiquiti, etc.)."
    }
  ],
  "equipe": null,
  "avis": [
    {
      "texte": "Très satisfaits de la rénovation électrique de notre cuisine.",
      "auteur": "Elisabeth D. (Rhode-Saint-Genèse)",
      "source": "Site de l'entreprise",
      "date": null,
      "note": null
    }
  ],
  "faq": [
    {
      "q": "Dois-je demander un renforcement compteur auprès de mon gestionnaire de réseau de distribution ?",
      "r": "Pas toujours ! Nos bornes intelligentes peuvent adapter leur puissance en temps réel pour ne jamais dépasser la limite de votre compteur (délestage dynamique)."
    },
    {
      "q": "Dois-je déclarer ma borne de recharge ?",
      "r": "Oui, c'est obligatoire. Toute installation de borne de recharge doit être déclarée auprès de votre gestionnaire de réseau de distribution (comme ORES)."
    },
    {
      "q": "Mon installation doit-elle être contrôlée par un organisme ?",
      "r": "Une fois l'installation terminée, un contrôle de conformité par un organisme agréé est nécessaire."
    },
    {
      "q": "Combien coûte une installation de borne ?",
      "r": "Le prix varie selon la distance entre le tableau électrique et la borne, et les travaux de génie civil nécessaires. Contactez-nous pour un devis précis."
    },
    {
      "q": "Monophasé ou triphasé ?",
      "r": "Le triphasé permet généralement de charger plus vite (jusqu'à 22 kW), mais le monophasé (7,4 kW) suffit largement pour une recharge nocturne complète."
    },
    {
      "q": "À la vente, que se passe-t-il si le rapport de contrôle est négatif ?",
      "r": "L'acheteur dispose de 18 mois (à partir de la date de vente) pour mettre l'installation en conformité."
    }
  ],
  "maintenance": [
    {
      "nom": "Contrats de maintenance (tertiaire)",
      "contenu": [
        "Visites préventives",
        "Test des disjoncteurs, de l'éclairage de sécurité et des tableaux électriques"
      ],
      "frequence": null,
      "prix_annuel": null
    }
  ],
  "showroom": null,
  "recrutement": null,
  "devis": {
    "champs": [
      "type_travaux",
      "type_batiment",
      "annee_batiment",
      "commune",
      "pv_controle",
      "photos_tableau",
      "echeance",
      "message"
    ],
    "delai_reponse": null,
    "visite_technique": null,
    "mention": "Devis gratuit"
  }
};

/** Textes composés par KYW à partir des données : à valider par le client. */
export const textes = {
  description: { valeur: "Dyvelec, électricien à Boninne (Namur) : dépannage, rénovation, mise en conformité RGIE, bornes de recharge et photovoltaïque.", placeholder: true },
};

export const nonProuves: Record<string, { placeholder: true }> = {
  "entreprise.slogan": {
    "placeholder": true
  },
  "zone.rayon_km": {
    "placeholder": true
  },
  "urgence.plages": {
    "placeholder": true
  },
  "urgence.frais_deplacement": {
    "placeholder": true
  },
  "urgence.consignes": {
    "placeholder": true
  },
  "services[depannage].delai": {
    "placeholder": true
  },
  "services[depannage].photo": {
    "placeholder": true
  },
  "services[renovation].delai": {
    "placeholder": true
  },
  "services[installation].delai": {
    "placeholder": true
  },
  "services[installation].photo": {
    "placeholder": true
  },
  "services[conformite].delai": {
    "placeholder": true
  },
  "services[conformite].photo": {
    "placeholder": true
  },
  "services[bornes].delai": {
    "placeholder": true
  },
  "services[bornes].fourchette": {
    "placeholder": true
  },
  "services[photovoltaique].delai": {
    "placeholder": true
  },
  "services[photovoltaique].fourchette": {
    "placeholder": true
  },
  "services[batteries].delai": {
    "placeholder": true
  },
  "services[batteries].fourchette": {
    "placeholder": true
  },
  "services[batteries].photo": {
    "placeholder": true
  },
  "services[domotique].delai": {
    "placeholder": true
  },
  "services[domotique].fourchette": {
    "placeholder": true
  },
  "services[tertiaire].delai": {
    "placeholder": true
  },
  "services[tertiaire].fourchette": {
    "placeholder": true
  },
  "services[cablage].delai": {
    "placeholder": true
  },
  "services[cablage].fourchette": {
    "placeholder": true
  },
  "services[videosurveillance].delai": {
    "placeholder": true
  },
  "services[videosurveillance].fourchette": {
    "placeholder": true
  },
  "services[videosurveillance].photo": {
    "placeholder": true
  },
  "services[parlophonie].delai": {
    "placeholder": true
  },
  "services[parlophonie].fourchette": {
    "placeholder": true
  },
  "services[parlophonie].photo": {
    "placeholder": true
  },
  "services[eclairage].delai": {
    "placeholder": true
  },
  "services[eclairage].fourchette": {
    "placeholder": true
  },
  "services[autoconstruction].delai": {
    "placeholder": true
  },
  "services[autoconstruction].photo": {
    "placeholder": true
  },
  "conformite.organismes_cites": {
    "placeholder": true
  },
  "realisations[chateau-annevoie].annee": {
    "placeholder": true
  },
  "realisations[chateau-annevoie].puissance_kwc": {
    "placeholder": true
  },
  "realisations[chateau-annevoie].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[chateau-annevoie].nb_points": {
    "placeholder": true
  },
  "realisations[chateau-annevoie].contrainte": {
    "placeholder": true
  },
  "realisations[chapelle-strip-led].commune": {
    "placeholder": true
  },
  "realisations[chapelle-strip-led].annee": {
    "placeholder": true
  },
  "realisations[chapelle-strip-led].puissance_kwc": {
    "placeholder": true
  },
  "realisations[chapelle-strip-led].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[chapelle-strip-led].nb_points": {
    "placeholder": true
  },
  "realisations[chapelle-strip-led].contrainte": {
    "placeholder": true
  },
  "realisations[bornes-parking].commune": {
    "placeholder": true
  },
  "realisations[bornes-parking].annee": {
    "placeholder": true
  },
  "realisations[bornes-parking].puissance_kwc": {
    "placeholder": true
  },
  "realisations[bornes-parking].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[bornes-parking].nb_points": {
    "placeholder": true
  },
  "realisations[bornes-parking].contrainte": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].commune": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].annee": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].puissance_kwc": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].nb_points": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].materiel": {
    "placeholder": true
  },
  "realisations[photovoltaique-toit-plat].contrainte": {
    "placeholder": true
  },
  "realisations[tableau-electrique].commune": {
    "placeholder": true
  },
  "realisations[tableau-electrique].annee": {
    "placeholder": true
  },
  "realisations[tableau-electrique].puissance_kwc": {
    "placeholder": true
  },
  "realisations[tableau-electrique].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[tableau-electrique].nb_points": {
    "placeholder": true
  },
  "realisations[tableau-electrique].materiel": {
    "placeholder": true
  },
  "realisations[tableau-electrique].contrainte": {
    "placeholder": true
  },
  "realisations[tableau-domotique].commune": {
    "placeholder": true
  },
  "realisations[tableau-domotique].annee": {
    "placeholder": true
  },
  "realisations[tableau-domotique].puissance_kwc": {
    "placeholder": true
  },
  "realisations[tableau-domotique].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[tableau-domotique].nb_points": {
    "placeholder": true
  },
  "realisations[tableau-domotique].materiel": {
    "placeholder": true
  },
  "realisations[tableau-domotique].contrainte": {
    "placeholder": true
  },
  "realisations[rack-informatique].commune": {
    "placeholder": true
  },
  "realisations[rack-informatique].annee": {
    "placeholder": true
  },
  "realisations[rack-informatique].puissance_kwc": {
    "placeholder": true
  },
  "realisations[rack-informatique].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[rack-informatique].nb_points": {
    "placeholder": true
  },
  "realisations[rack-informatique].materiel": {
    "placeholder": true
  },
  "realisations[rack-informatique].contrainte": {
    "placeholder": true
  },
  "realisations[eclairage-cuisines].commune": {
    "placeholder": true
  },
  "realisations[eclairage-cuisines].annee": {
    "placeholder": true
  },
  "realisations[eclairage-cuisines].puissance_kwc": {
    "placeholder": true
  },
  "realisations[eclairage-cuisines].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[eclairage-cuisines].nb_points": {
    "placeholder": true
  },
  "realisations[eclairage-cuisines].contrainte": {
    "placeholder": true
  },
  "realisations[eclairage-magasin].commune": {
    "placeholder": true
  },
  "realisations[eclairage-magasin].annee": {
    "placeholder": true
  },
  "realisations[eclairage-magasin].puissance_kwc": {
    "placeholder": true
  },
  "realisations[eclairage-magasin].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[eclairage-magasin].nb_points": {
    "placeholder": true
  },
  "realisations[eclairage-magasin].contrainte": {
    "placeholder": true
  },
  "realisations[eclairage-salle-de-bains-wc].commune": {
    "placeholder": true
  },
  "realisations[eclairage-salle-de-bains-wc].annee": {
    "placeholder": true
  },
  "realisations[eclairage-salle-de-bains-wc].puissance_kwc": {
    "placeholder": true
  },
  "realisations[eclairage-salle-de-bains-wc].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[eclairage-salle-de-bains-wc].nb_points": {
    "placeholder": true
  },
  "realisations[eclairage-salle-de-bains-wc].contrainte": {
    "placeholder": true
  },
  "realisations[spots-bureau].commune": {
    "placeholder": true
  },
  "realisations[spots-bureau].annee": {
    "placeholder": true
  },
  "realisations[spots-bureau].puissance_kwc": {
    "placeholder": true
  },
  "realisations[spots-bureau].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[spots-bureau].nb_points": {
    "placeholder": true
  },
  "realisations[spots-bureau].contrainte": {
    "placeholder": true
  },
  "realisations[suspensions].commune": {
    "placeholder": true
  },
  "realisations[suspensions].annee": {
    "placeholder": true
  },
  "realisations[suspensions].puissance_kwc": {
    "placeholder": true
  },
  "realisations[suspensions].puissance_borne_kw": {
    "placeholder": true
  },
  "realisations[suspensions].nb_points": {
    "placeholder": true
  },
  "realisations[suspensions].materiel": {
    "placeholder": true
  },
  "realisations[suspensions].contrainte": {
    "placeholder": true
  },
  "certifications": {
    "placeholder": true
  },
  "marques[Smappee].realisations": {
    "placeholder": true
  },
  "marques[Peblar].realisations": {
    "placeholder": true
  },
  "marques[Wallbox].realisations": {
    "placeholder": true
  },
  "marques[Zaptec].realisations": {
    "placeholder": true
  },
  "marques[Azimut].realisations": {
    "placeholder": true
  },
  "marques[Huawei].realisations": {
    "placeholder": true
  },
  "marques[SMA].realisations": {
    "placeholder": true
  },
  "marques[Niko].realisations": {
    "placeholder": true
  },
  "marques[Loxone].realisations": {
    "placeholder": true
  },
  "marques[Qbus].realisations": {
    "placeholder": true
  },
  "marques[Hager].realisations": {
    "placeholder": true
  },
  "marques[Schneider Electric].realisations": {
    "placeholder": true
  },
  "marques[Nexans].realisations": {
    "placeholder": true
  },
  "marques[Uni-Bright].realisations": {
    "placeholder": true
  },
  "marques[Ubiquiti].realisations": {
    "placeholder": true
  },
  "marques[Cisco].realisations": {
    "placeholder": true
  },
  "marques[Zyxel].realisations": {
    "placeholder": true
  },
  "marques[Hikvision].realisations": {
    "placeholder": true
  },
  "marques[Dahua].realisations": {
    "placeholder": true
  },
  "forfaits[Dépannage urgence].exclus": {
    "placeholder": true
  },
  "forfaits[Réparation & rénovation].exclus": {
    "placeholder": true
  },
  "forfaits[Installation électrique].exclus": {
    "placeholder": true
  },
  "forfaits[Diagnostic & mise en conformité].exclus": {
    "placeholder": true
  },
  "aides": {
    "placeholder": true
  },
  "methode[0].duree": {
    "placeholder": true
  },
  "methode[1].duree": {
    "placeholder": true
  },
  "methode[2].duree": {
    "placeholder": true
  },
  "equipe": {
    "placeholder": true
  },
  "avis[0].date": {
    "placeholder": true
  },
  "avis[0].note": {
    "placeholder": true
  },
  "maintenance[Contrats de maintenance (tertiaire)].frequence": {
    "placeholder": true
  },
  "maintenance[Contrats de maintenance (tertiaire)].prix_annuel": {
    "placeholder": true
  },
  "showroom": {
    "placeholder": true
  },
  "recrutement": {
    "placeholder": true
  },
  "devis.delai_reponse": {
    "placeholder": true
  },
  "devis.visite_technique": {
    "placeholder": true
  }
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  "photos/tableau-electrique.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/borne-easee-poteau.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/panneaux-toit-plat.webp": {
    "largeur": 1600,
    "hauteur": 576
  },
  "photos/tableau-domotique.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/spots-bureau.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/rack-informatique.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/cour-chateau-annevoie.webp": {
    "largeur": 1600,
    "hauteur": 900
  },
  "photos/applique-tekna.webp": {
    "largeur": 900,
    "hauteur": 1600
  },
  "photos/led-chapelle.webp": {
    "largeur": 1012,
    "hauteur": 1800
  },
  "photos/bornes-easee-mur-parking.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/eclairage-cuisine.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/strip-led-cuisine.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/strip-led-mur-magasin.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/eclairage-miroir.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/strip-led-wc.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/luminaires-suspensions.webp": {
    "largeur": 1200,
    "hauteur": 1600
  }
};

export const telHref = () => `tel:${site.entreprise.telephone.replace(/[^+\d]/g, '')}`;
export const adresseLigne = () => `${site.entreprise.adresse.rue}, ${site.entreprise.adresse.cp} ${site.entreprise.adresse.commune}`;

/** Textes de la maquette d15 « Vantaux ouverts » (composés par KYW : placeholder: true, à remplacer par client). */
export const maquette = {
  placeholder: true,
  metier: 'Électricité générale',
  accroche: 'Câbler, puis éclairer.',
  /** Photo encadrée entre les vantaux, une par route (ratio d'origine, jamais recadrée). */
  vantaux: {
    accueil: { titre: 'Câbler, puis éclairer.', photo: 'photos/led-chapelle.webp', alt: 'Plafond de chapelle éclairé par un ruban LED' },
    neuf: { titre: 'Neuf et extension', photo: 'photos/eclairage-cuisine.webp', alt: "Éclairage d'une cuisine" },
    lumiere: { titre: 'Lumière et domotique', photo: 'photos/applique-tekna.webp', alt: 'Applique TEKNA allumée' },
    realisations: { titre: 'Réalisations', photo: 'photos/cour-chateau-annevoie.webp', alt: "Cour du château d'Annevoie éclairée" },
    autoconstruction: { titre: 'Construire soi-même', photo: 'photos/tableau-domotique.webp', alt: 'Tableau domotique câblé' },
    projet: { titre: 'Votre projet', photo: 'photos/spots-bureau.webp', alt: 'Bureau éclairé par des spots' },
    contact: { titre: 'Contact et zone', photo: 'photos/borne-easee-poteau.webp', alt: 'Borne de recharge Easee sur poteau' },
    faq: { titre: 'Vos questions', photo: 'photos/bornes-easee-mur-parking.webp', alt: 'Bornes Easee murales dans un parking' },
    certifications: { titre: 'Les garanties', photo: 'photos/rack-informatique.webp', alt: 'Baie informatique câblée' },
    conformite: { titre: 'Mise en conformité', photo: 'photos/tableau-electrique.webp', alt: 'Tableau électrique, rangées de disjoncteurs' },
    introuvable: { titre: 'Derrière cette porte, il n’y a rien.', photo: 'photos/strip-led-wc.webp', alt: 'Ruban LED allumé dans un WC' },
  },
  chapelle: {
    titre: 'La chapelle',
    legende: 'Éclairage strip LED, chapelle',
    texte: 'Un ruban LED glissé derrière la corniche du plafond : la lumière dessine les moulures sans montrer sa source.',
    fiche: 'chapelle-strip-led',
  },
  /** Fiches réalisations : texte développé et contrainte, composés par KYW (illustratifs, à valider par Dyvelec). */
  fiches: {
    'chateau-annevoie': { contrainte: 'Site classé : fixations et câbles sans percer la pierre ancienne.', texte: 'Des appliques TEKNA posées sur les façades de la cour éclairent le pavé et la pierre sans éblouir le visiteur. Les câbles suivent les joints et les descentes d’eau pour rester invisibles de jour. L’allumage est séparé par façade pour doser l’ambiance du soir.' },
    'chapelle-strip-led': { contrainte: 'Plafond ancien : aucune saignée, alimentation ramenée par la corniche.', texte: 'Le ruban court dans l’ombre de la corniche et fait monter la lumière vers la voûte. L’alimentation passe dans l’épaisseur des moulures, sans entailler le plâtre. Une teinte chaude, réglée bas, garde le calme du lieu.' },
    'bornes-parking': { contrainte: 'Deux supports : bornes contre la façade et borne sur poteau au milieu des places.', texte: 'Des bornes Easee fixées au mur du parking et une borne sur poteau pour les places centrales. Chaque borne a son circuit protégé depuis le tableau. La gestion de charge répartit la puissance disponible entre les voitures branchées.' },
    'photovoltaique-toit-plat': { contrainte: 'Toit plat : panneaux lestés, sans percer l’étanchéité.', texte: 'Des panneaux posés sur un toit plat, orientés et lestés pour ne pas toucher à la membrane. Les câbles descendent par une gaine jusqu’à l’onduleur, près du tableau. Le raccordement suit le contrôle RGIE de l’installation.' },
    'tableau-electrique': { contrainte: 'Habitation occupée : coupure limitée à une demi-journée.', texte: 'Un tableau refait à neuf, rangées de disjoncteurs repérées circuit par circuit, différentiels séparés pour les pièces humides. Le schéma unifilaire est mis à jour pour le contrôle. Chaque départ porte une étiquette lisible.' },
    'tableau-domotique': { contrainte: 'Modules domotiques et protections réunis dans un seul coffret.', texte: 'Le coffret réunit les modules domotiques et la protection des circuits. Lumières et volets passent par le bus, les circuits de puissance restent classiques. Le câblage est peigné pour qu’une évolution reste simple.' },
    'rack-informatique': { contrainte: 'Bureaux en activité : intervention hors des heures d’ouverture.', texte: 'Une baie câblée pour des bureaux : panneau de brassage, câbles repérés, alimentation protégée. Chaque prise réseau du plateau remonte à la baie. Le rangement des cordons laisse la ventilation libre.' },
    'eclairage-cuisines': { contrainte: 'Lumière intégrée sous les meubles hauts, posée avec le cuisiniste.', texte: 'Une cuisine éclairée en deux couches : le plafond pour la pièce, un ruban sous les meubles pour le plan de travail. Les alimentations sont cachées dans les caissons. Chaque zone a son interrupteur.' },
    'eclairage-magasin': { contrainte: 'Mur de présentation éclairé sans ombre portée sur les produits.', texte: 'Un ruban encastré dans le mur du magasin donne une lumière régulière sur les rayonnages. Le profilé masque les points lumineux. L’éclairage s’allume avec la boutique, sur un circuit séparé.' },
    'eclairage-salle-de-bains-wc': { contrainte: 'Pièces humides : matériel adapté aux volumes de la salle de bains.', texte: 'Un miroir rétroéclairé dans la salle de bains et un ruban discret dans le WC. Les deux pièces sont protégées par un différentiel 30 mA. La lumière reste douce face au miroir.' },
    'spots-bureau': { contrainte: 'Faux plafond existant : spots posés sans le démonter.', texte: 'Des spots encastrés répartis au plafond d’un bureau pour une lumière égale sur les postes de travail. Ils sont regroupés en zones commandées séparément. La pose s’est faite dans le faux plafond existant.' },
    suspensions: { contrainte: 'Hauteur réglée sur place, dans l’axe de la table.', texte: 'Des luminaires suspendus au-dessus d’une table, alignés sur son axe. Les points de raccordement ont été placés au plafond avant la finition. Un variateur règle l’intensité selon le moment.' },
  } as Record<string, { contrainte: string; texte: string }>,
  /** Accueil : services rangés par situation du client (situation et inclus : données Dyvelec). */
  besoins: [
    { id: 'depannage', lien: '/contact/#urgence' },
    { id: 'conformite', lien: '/conformite/' },
    { id: 'renovation', lien: '/neuf-extension/#renovation' },
    { id: 'installation', lien: '/neuf-extension/#installation' },
    { id: 'bornes', lien: '/neuf-extension/#bornes' },
    { id: 'photovoltaique', lien: '/neuf-extension/#photovoltaique' },
  ],
  /** Urgence : consignes générales de sécurité et frais (illustratifs, non publiés par Dyvelec). */
  urgence: {
    consignes: [
      'Odeur de brûlé, étincelle, prise qui chauffe : coupez le disjoncteur général.',
      'Un différentiel qui saute aussitôt réarmé : ne le réarmez plus, débranchez les appareils du circuit.',
      'Eau près d’un appareil ou d’un câble : ne touchez à rien avant d’avoir coupé le courant.',
      'Notez ce qui fonctionnait au moment de la panne : le diagnostic sera plus rapide.',
    ],
    frais: 'Déplacement et plages du soir ou du week-end : à confirmer.',
    zone: 'Dépannage dans les communes de la zone ci-contre, autour de Boninne.',
  },
  /** Conformité : visite de l'organisme et partage des rôles (cadre RGIE, formulation KYW). */
  conformiteVisite: { titre: 'Nouvelle visite de l’organisme agréé', texte: 'Après les travaux, l’organisme revient contrôler l’installation et délivre un procès-verbal positif.' },
  conformiteRoles: [
    { qui: 'Vous, propriétaire', fait: 'Choisissez l’organisme agréé, commandez le contrôle et gardez le dossier de l’installation.' },
    { qui: 'Dyvelec, électricien', fait: 'Diagnostic, travaux de mise en conformité, schéma unifilaire et plans de position.' },
    { qui: 'L’organisme agréé', fait: 'Contrôle sur place, procès-verbal, puis nouvelle visite une fois les défauts corrigés.' },
  ],
  /** Devis : délai et visite (illustratifs). */
  devisDelai: 'Réponse sous 2 jours ouvrables',
  devisVisite: ['Oui, une visite technique sur place', 'Non, un devis sur plans ou photos suffit'],
  realisationsTitre: 'Ce que Dyvelec a éclairé et câblé',
  types: { depannage: 'Dépannage', renovation: 'Rénovation', conformite: 'Conformité', neuf: 'Neuf', photovoltaique: 'Photovoltaïque', borne: 'Bornes de recharge', domotique: 'Domotique', securite: 'Sécurité', tertiaire: 'Tertiaire' } as Record<string, string>,
  /** Réalisations de l'accueil (les autres sur la page Réalisations) ; `ronde` : la vignette circulaire. */
  accueilFiches: ['chateau-annevoie', 'eclairage-salle-de-bains-wc', 'eclairage-magasin', 'tableau-domotique', 'spots-bureau', 'bornes-parking', 'suspensions', 'eclairage-cuisines'],
  ronde: 'eclairage-salle-de-bains-wc',
  architectes: {
    titre: 'Avec les architectes et ceux qui construisent',
    note: 'Répartition illustrative : les prestations citées sont celles publiées par Dyvelec.',
    lignes: [
      { titre: 'Maison neuve', texte: 'Installation électrique, tableau, prises et points lumineux, borne de recharge. Des plans et schémas peuvent être préparés pour un chantier en autoconstruction.', lien: '/neuf-extension/', libelle: 'Neuf et extension' },
      { titre: 'Extension et transformation', texte: 'Modernisation de la distribution, remplacement du tableau, et contrôle après une modification ou une extension majeure.', lien: '/conformite/', libelle: 'La conformité' },
      { titre: 'Appartement', texte: 'Rénovation de l’installation, luminaires, interrupteurs et prises, domotique sans fil Zigbee pour l’existant.', lien: '/eclairage-domotique/', libelle: 'Lumière et domotique' },
    ],
  },
  garantiesTitre: 'Garanties et conformité',
  certificationsTexte: 'Certifications et agréments : à confirmer. Aucune n’est publiée par Dyvelec à ce jour.',
  delaiVente: 'Vente avec un rapport négatif : 18 mois à partir de la date de vente pour mettre l’installation en conformité.',
  projetTitre: 'Parlez-nous du chantier',
  projetTexte: 'Formulaire de démonstration : rien n’est envoyé.',
  pageNeuf: {
    services: ['installation', 'renovation', 'bornes', 'photovoltaique', 'batteries', 'depannage', 'conformite'],
    intro: 'Une installation neuve ou une extension se prépare avant la première saignée : le tableau, les circuits, les points lumineux.',
  },
  pageLumiere: {
    services: ['eclairage', 'domotique', 'cablage', 'videosurveillance', 'parlophonie', 'tertiaire'],
    intro: 'Éclairage intérieur, extérieur ou de mise en valeur, domotique filaire ou sans fil, réseau et sécurité.',
  },
  pageAuto: {
    service: 'autoconstruction',
    intro: 'Vous posez, Dyvelec accompagne : de la visite conseil à la vérification avant le contrôle agréé.',
  },
  pageContact: {
    intro: 'Dyvelec travaille depuis Boninne, sur l’axe de l’E411 et jusqu’au sud de Bruxelles.',
    autres: 'Le site de Dyvelec mentionne aussi Liège, Charleroi et le Brabant : demandez si votre adresse est couverte.',
  },
};
