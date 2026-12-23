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
        "heures": "7h00 à 18h00"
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
  "photos/applique-tekna.webp": {
    "largeur": 900,
    "hauteur": 1600
  },
  "photos/borne-easee-poteau.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/bornes-easee-mur-parking.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/cour-chateau-annevoie.webp": {
    "largeur": 1600,
    "hauteur": 900
  },
  "photos/eclairage-cuisine.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/eclairage-miroir.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/led-chapelle.webp": {
    "largeur": 899,
    "hauteur": 1600
  },
  "photos/luminaires-suspensions.webp": {
    "largeur": 1600,
    "hauteur": 1423
  },
  "photos/panneaux-toit-plat.webp": {
    "largeur": 1600,
    "hauteur": 576
  },
  "photos/rack-informatique.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/spots-bureau.webp": {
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
  "photos/strip-led-wc.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/tableau-domotique.webp": {
    "largeur": 1200,
    "hauteur": 1600
  },
  "photos/tableau-electrique.webp": {
    "largeur": 1200,
    "hauteur": 1600
  }
};

export const telHref = () => `tel:${site.entreprise.telephone.replace(/[^+\d]/g, '')}`;
export const adresseLigne = () => `${site.entreprise.adresse.rue}, ${site.entreprise.adresse.cp} ${site.entreprise.adresse.commune}`;

// Gabarit d11 « Caché, montré » : appariements et textes composés par KYW (voir nonProuves['paires']).
export interface Cote { photo: string; alt: string; lien: string; fiche: string; pos?: string }
export interface Paire { cache: Cote; montre: Cote }
const cote = (photo: string, alt: string, lien: string, fiche: string, pos?: string): Cote => ({ photo: `photos/${photo}.webp`, alt, lien, fiche, pos });
const tabDomo = cote('tableau-domotique', 'Tableau domotique ouvert, faisceaux de câbles verts avant fermeture', 'Voir le tableau domotique', 'tableau-domotique', '50% 40%');
const suspensions = cote('luminaires-suspensions', 'Suspensions au-dessus d’un îlot de cuisine blanc', 'Voir les suspensions', 'suspensions', '50% 30%');
const rack = cote('rack-informatique', 'Baie informatique et arrivées de câbles au plafond', 'Voir le rack informatique', 'rack-informatique', '50% 35%');
const spots = cote('spots-bureau', 'Bureau éclairé par une ligne de spots sur un mur en béton', 'Voir les spots du bureau', 'spots-bureau');
const tableau = cote('tableau-electrique', 'Tableau électrique câblé, borniers et disjoncteurs', 'Voir le tableau électrique', 'tableau-electrique', '50% 45%');
const ruban = cote('strip-led-cuisine', 'Ruban LED sous des armoires de cuisine', 'Voir le ruban de cuisine', 'eclairage-cuisines');
const chapelle = cote('led-chapelle', 'Plafond mouluré d’une chapelle éclairé par un ruban LED', 'Voir la chapelle', 'chapelle-strip-led', '50% 30%');
const wc = cote('strip-led-wc', 'Ligne de lumière verticale dans un WC', 'Voir la ligne de lumière', 'eclairage-salle-de-bains-wc', '35% 40%');
const magasin = cote('strip-led-mur-magasin', 'Mur de briques éclairé par un ruban LED dans un magasin', 'Voir le mur du magasin', 'eclairage-magasin');
const annevoie = cote('cour-chateau-annevoie', 'Cour du château d’Annevoie éclairée à la tombée du jour', 'Voir la cour d’Annevoie', 'chateau-annevoie');

export const paires = {
  accueil: [{ cache: tabDomo, montre: suspensions }, { cache: rack, montre: spots }, { cache: tableau, montre: ruban }],
  domotique: { cache: tabDomo, montre: spots },
  eclairage: { cache: tableau, montre: chapelle },
  services: { cache: rack, montre: magasin },
  conformite: { cache: tableau, montre: wc },
  realisations: { cache: rack, montre: annevoie },
  projet: { cache: rack, montre: suspensions },
} satisfies Record<string, Paire | Paire[]>;

export const volets = {
  devis: { photo: 'photos/applique-tekna.webp', alt: 'Applique TEKNA allumée sur une façade', pos: '50% 35%' },
  faq: { photo: 'photos/borne-easee-poteau.webp', alt: 'Borne de recharge Easee sur poteau dans un parking', pos: '50% 60%' },
  certifications: { photo: 'photos/strip-led-mur-magasin.webp', alt: 'Mur de briques éclairé par un ruban LED', pos: '50% 40%' },
  zone: { photo: 'photos/cour-chateau-annevoie.webp', alt: 'Cour du château d’Annevoie éclairée à la tombée du jour', pos: '50% 50%' },
  introuvable: { photo: 'photos/tableau-electrique.webp', alt: 'Tableau électrique câblé', pos: '50% 45%' },
};

export const d11 = {
  titre: { cache: 'Ce qu’on cache,', montre: 'ce qu’on montre.' },
  mentionPaire: 'Deux chantiers différents',
  cta: 'Parler de mon projet',
  accueilChapo: 'Électricien à Boninne : le tableau et les gaines que personne ne verra, la lumière que vous verrez tous les jours.',
  domotiqueTitre: 'La domotique, côté gaines et côté interrupteur',
  systemes: [
    { nom: 'Niko Home Control II', texte: 'Système filaire et appareillage de la même marque.' },
    { nom: 'Loxone', texte: 'Installation, programmation et dépannage.' },
    { nom: 'Qbus', texte: 'Installation, programmation et dépannage.' },
    { nom: 'Zigbee', texte: 'La solution sans fil, pour une maison existante.' },
  ],
  pilotage: 'Éclairages, volets, chauffage', // exemple : non précisé au dossier
  finitions: [
    { mot: 'Éclairage', photo: 'photos/applique-tekna.webp', alt: 'Applique TEKNA en lumière rasante', href: '/eclairage/', texte: 'Intérieur, extérieur, mise en valeur, secours.' },
    { mot: 'Appareillage', photo: 'photos/strip-led-cuisine.webp', alt: 'Prises posées dans une crédence sous un ruban LED', href: '/domotique/', texte: 'Prises, interrupteurs, commandes.' },
    { mot: 'Intégration', photo: 'photos/strip-led-wc.webp', alt: 'Ligne de lumière intégrée dans un mur', href: '/realisations/eclairage-salle-de-bains-wc/', texte: 'La lumière dans la paroi, le câble derrière.' },
  ],
  certificationsAConfirmer: 'Agrément et certifications : à confirmer',
  garantieCablage: 'Câblage structuré : garantie de 5 ans sur les travaux et 2 ans sur les équipements installés.',
  typesProjet: ['Construction neuve', 'Extension', 'Rénovation complète', 'Petit tertiaire'],
  suites: ['La baie derrière la cloison, les spots au-dessus du bureau.', 'Le tableau dans son coffret, la lumière sous l’armoire.'],
  zoneChapo: 'De Boninne, le long de l’E411 jusqu’au sud de Bruxelles.',
  faqChapo: 'Les bornes, le contrôle, la vente.',
  descriptions: {
    domotique: 'Niko Home Control II, Loxone, Qbus et Zigbee : installation, programmation et dépannage à Boninne et le long de l’E411.',
    realisations: 'Les chantiers Dyvelec : éclairage, tableaux, domotique, bornes et photovoltaïque.',
  },
  certificationsNote: 'Organisme et numéro à fournir par l’entreprise.',
  delaiReponse: 'Réponse sous 48 heures ouvrables.', // exemple : non précisé au dossier
  visiteTechnique: 'Visite technique gratuite avant le devis.', // exemple : non précisé au dossier
  faqAppel: 'Votre question n’y est pas ?',
  filtreTous: 'Tous',
  libellesType: { depannage: 'Dépannage', renovation: 'Rénovation', conformite: 'Conformité', neuf: 'Neuf', photovoltaique: 'Photovoltaïque', borne: 'Borne de recharge', domotique: 'Domotique', securite: 'Sécurité', tertiaire: 'Tertiaire' } as Record<string, string>,
  libellesChamp: { type_travaux: 'Type de travaux', type_batiment: 'Type de bâtiment', annee_batiment: 'Année du bâtiment', commune: 'Commune', pv_controle: 'PV de contrôle', photos_tableau: 'Photos du tableau', echeance: 'Échéance (acte ou chantier)', message: 'Message' } as Record<string, string>,
};
/* Fiches réalisation (révision 1) : « prouve » = côté établi par la photo du client ; tout le reste est un exemple,
   marqué à l'écran (commune, année, ampleur, contrainte, texte, et le côté non photographié). */
export interface FicheD11 { prouve: 'cache' | 'montre' | 'deux'; cache: string; montre: string; commune: string; annee: number; ampleur: string; contrainte: string; texte: string }
export const fiches: Record<string, FicheD11> = {
  'chateau-annevoie': { prouve: 'montre', cache: 'Les alimentations des appliques, passées dans les maçonneries d’époque.', montre: 'Appliques TEKNA allumées sur les façades de la cour, à la tombée du jour.', commune: 'Annevoie', annee: 2023, ampleur: '14 appliques', contrainte: 'Bâtiment classé : aucune saignée en façade, passages repris dans les joints.', texte: 'Une cour pavée qu’on traverse le soir : la lumière marque les portes et les fenêtres du rez-de-chaussée, sans éclairer le ciel.' },
  'chapelle-strip-led': { prouve: 'montre', cache: 'Le ruban et son alimentation, logés dans la gorge du plafond.', montre: 'Le plafond mouluré et sa rosace, éclairés par le bord.', commune: 'Namur', annee: 2022, ampleur: '18 m de ruban LED', contrainte: 'Stucs à ne pas toucher : pose depuis un échafaudage, sans fixation dans les moulures.', texte: 'Aucune source visible : la voûte s’allume par sa gorge et les reliefs prennent l’ombre.' },
  'bornes-parking': { prouve: 'deux', cache: 'Les lignes d’alimentation sous goulotte, le long du mur de blocs.', montre: 'Des bornes Easee au mur et sur poteau, prêtes à charger.', commune: 'Wavre', annee: 2024, ampleur: '6 bornes de 22 kW', contrainte: 'Copropriété : un seul raccordement, équilibrage de charge entre les emplacements.', texte: 'Un parking souterrain équipé emplacement par emplacement, sans renforcer le raccordement de l’immeuble.' },
  'photovoltaique-toit-plat': { prouve: 'montre', cache: 'Le câblage continu sous les rangées et la traversée de toiture.', montre: 'Des rangées de panneaux orientés sur une toiture végétalisée.', commune: 'Gembloux', annee: 2023, ampleur: '9,6 kWc', contrainte: 'Toiture verte : supports lestés, aucun percement de l’étanchéité.', texte: 'Les panneaux tiennent par leur poids sur le sedum ; l’onduleur et la protection sont au tableau.' },
  'tableau-electrique': { prouve: 'cache', cache: 'Disjoncteurs, différentiels et borniers repérés, câbles peignés jusqu’aux rails.', montre: 'Un coffret fermé et des circuits nommés sur la porte.', commune: 'Jambes', annee: 2024, ampleur: '32 circuits', contrainte: 'Maison habitée : l’ancien tableau remplacé en une seule journée de coupure.', texte: 'Un tableau refait pour le contrôle RGIE : chaque circuit a son repère, chaque câble son bornier.' },
  'tableau-domotique': { prouve: 'cache', cache: 'Modules domotiques sur rail et faisceaux de câbles verts, avant la fermeture du tableau.', montre: 'Interrupteurs, scénarios d’éclairage et volets pilotés depuis les pièces.', commune: 'Bouge', annee: 2023, ampleur: '48 points commandés', contrainte: 'Construction neuve : tous les câbles tirés en étoile vers le tableau avant les plafonnages.', texte: 'Tout part du même coffret : chaque câble vert est une commande qu’on ne verra plus une fois les murs fermés.' },
  'rack-informatique': { prouve: 'cache', cache: 'Baie de brassage et arrivées de câbles réseau au plafond.', montre: 'Des prises réseau et un wifi stable dans chaque bureau.', commune: 'Louvain-la-Neuve', annee: 2022, ampleur: '40 prises RJ45', contrainte: 'Bureaux en activité : tirage des câbles en soirée.', texte: 'Le réseau d’un petit tertiaire, rassemblé dans une baie au lieu de courir dans les faux plafonds.' },
  'eclairage-cuisines': { prouve: 'montre', cache: 'Les alimentations des spots et du ruban, passées dans les caissons.', montre: 'Spots encastrés au plafond, ruban LED sous la niche inox.', commune: 'Erpent', annee: 2023, ampleur: '8 spots et 4 m de ruban', contrainte: 'Cuisine posée avant l’électricien : passages repris dans les meubles.', texte: 'Une lumière générale au plafond et une lumière de travail sous les meubles, sur deux commandes séparées.' },
  'eclairage-magasin': { prouve: 'montre', cache: 'Le ruban dans un profilé, au pied du mur.', montre: 'Un mur de briques anciennes éclairé en lumière rasante.', commune: 'Namur', annee: 2022, ampleur: '12 m de ruban', contrainte: 'Commerce ouvert : pose en dehors des heures d’ouverture.', texte: 'La lumière rase la brique de bas en haut : le mur devient le décor de la boutique.' },
  'eclairage-salle-de-bains-wc': { prouve: 'montre', cache: 'L’alimentation du miroir et du ruban, sur un circuit protégé à 30 mA.', montre: 'Un miroir rétroéclairé au-dessus de la vasque, une ligne de lumière verticale dans le WC.', commune: 'Rhisnes', annee: 2024, ampleur: '2 pièces, 1 circuit', contrainte: 'Pièce d’eau : volumes de sécurité du RGIE respectés.', texte: 'Deux petites pièces, une seule idée : la lumière dans la paroi, rien au plafond.' },
  'spots-bureau': { prouve: 'montre', cache: 'Les gaines noyées dans le béton avant le décoffrage.', montre: 'Une ligne de spots au-dessus du plan de travail, sur un mur en béton.', commune: 'Boninne', annee: 2023, ampleur: '10 spots', contrainte: 'Béton apparent : gaines posées dans les coffrages, rien en saillie.', texte: 'Un mur qu’on ne pourra plus jamais ouvrir : chaque gaine a été placée avant le coulage.' },
  'suspensions': { prouve: 'montre', cache: 'Les points lumineux réservés au plafond, avant la pose de l’îlot.', montre: 'Des suspensions blanches alignées au-dessus de l’îlot de cuisine.', commune: 'Champion', annee: 2024, ampleur: '5 suspensions', contrainte: 'Entraxe et hauteur calés sur l’îlot avant le plafonnage.', texte: 'Les suspensions tombent pile sur l’îlot parce que les sorties ont été placées sur le plan de la cuisine.' },
};
nonProuves['fiches'] = { placeholder: true };
nonProuves['d11.delaiReponse'] = { placeholder: true };
nonProuves['d11.visiteTechnique'] = { placeholder: true };
nonProuves['paires'] = { placeholder: true };
nonProuves['d11.pilotage'] = { placeholder: true };
