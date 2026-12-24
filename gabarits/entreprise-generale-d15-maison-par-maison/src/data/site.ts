// Modèle de données « entreprise générale » : modele_donnees de data/portfolio-entreprise-generale/fiche-metier.json,
// rempli avec data/portfolio-entreprise-generale/client/donnees.json (Entreprise Depasse, Malonne).
// Règle : un champ non prouvé vaut null (le composant ne rend rien) ou porte placeholder: true.

export interface Marque { illustratif?: boolean; placeholder?: boolean }
export interface Entreprise {
  nom: string; forme: string; bce: string; tva: string; fondee: number | null; slogan: string | null;
  adresse: { rue: string; cp: string; commune: string };
  telephone: string; email: string | null;
  horaires_bureau: { jours: string; heures: string }[] | null;
  reseaux: { facebook?: string; instagram?: string; linkedin?: string } | null;
}
export interface Service { id: string; nom: string; resume: string; inclus: string[]; en_propre: boolean | null; segment: string; photo: string | null; photoMobile?: string }
export interface Photo { src: string; alt: string; sujet: string; avant: boolean }
export interface Realisation extends Marque {
  slug: string; titre: string; commune: string | null; annee: number | null;
  type: 'renovation' | 'extension' | 'neuf' | 'energetique' | 'interieur';
  surface_m2: number | null; duree_mois: number | null; budget_fourchette: string | null;
  architecte: string | null; contrainte: string | null; texte: string; photos: Photo[];
}
export interface Donnees {
  entreprise: Entreprise;
  zone: { communes: string[]; rayon_km: number | null; siege: { lat: number; lng: number } | null };
  services: Service[];
  realisations: Realisation[];
  methode: (Marque & { n: number; titre: string; texte: string; duree: string | null })[];
  garanties: (Marque & { nom: string; detail: string; preuve: string })[];
  equipe: { nom: string; role: string; photo: string | null }[] | null;
  experience_annees: number | null; // expérience du fondateur, pas l'âge de l'entreprise
  engagements: string[];
  partenaires: { nom: string; type: string; url: string | null }[] | null;
  avis: { texte: string; auteur: string; source: string; note: number | null }[] | null;
  aides: (Marque & { nom: string; texte: string; lien_officiel: string })[];
  faq: { q: string; r: string }[];
  chantiers_en_cours: { commune: string; type: string; debut: string; photo: string | null }[] | null;
  recrutement: { poste: string; contrat: string; texte: string }[] | null;
  devis: { champs: string[]; delai_reponse: string | null; visite_gratuite: boolean | null };
}

export const site: Donnees = {
  "entreprise": {
    "nom": "Entreprise Depasse",
    "forme": "personne physique (Depasse, Eric)",
    "bce": "0886.342.250",
    "tva": "BE0886342250",
    "fondee": 2010,
    "slogan": null,
    "adresse": {
      "rue": "Rue du Broctia 48",
      "cp": "5020",
      "commune": "Malonne (Namur)"
    },
    "telephone": "0479 25 26 16",
    "email": "info@entreprise-depasse.be",
    "horaires_bureau": [
      {
        "jours": "lundi au vendredi",
        "heures": "08:00-19:00"
      }
    ],
    "reseaux": null
  },
  "zone": {
    "communes": [
      "Malonne",
      "province de Namur",
      "province de Hainaut",
      "Brabant wallon"
    ],
    "rayon_km": null,
    "siege": null
  },
  "services": [
    {
      "id": "construction-neuve",
      "nom": "Construction neuve et gros œuvre",
      "resume": "Du terrassement de petite envergure à la maçonnerie.",
      "inclus": [
        "Terrassement de petite envergure, nivellement",
        "Égouttage",
        "Dalle en béton",
        "Maçonnerie en blocs, briques, pierre, pierre bleue",
        "Ossature bois"
      ],
      "en_propre": null,
      "segment": "neuf",
      "photo": "photos/neuf-05.webp",
      "photoMobile": "photos/neuf-05-m.webp"
    },
    {
      "id": "renovation",
      "nom": "Rénovation et transformations",
      "resume": "Transformations, bâtiments anciens et ouvertures de baies.",
      "inclus": [
        "Rénovation de grange ou de bâtiments anciens",
        "Ouverture de baies",
        "Transformations et aménagements"
      ],
      "en_propre": null,
      "segment": "renovation",
      "photo": "photos/transformation-03.webp"
    },
    {
      "id": "extensions",
      "nom": "Extensions et annexes",
      "resume": "Annexes et garages.",
      "inclus": [
        "Annexes",
        "Garages"
      ],
      "en_propre": null,
      "segment": "extension",
      "photo": "photos/annexe-05.webp"
    },
    {
      "id": "toiture-facade",
      "nom": "Toiture, isolation et façade",
      "resume": "Toitures plates, isolation et bardage.",
      "inclus": [
        "Toiture plate, couverture EPDM",
        "Isolation",
        "Bardage bois ou Eternit"
      ],
      "en_propre": null,
      "segment": "energetique",
      "photo": "photos/annexe-01.webp"
    },
    {
      "id": "interieur",
      "nom": "Aménagements intérieurs",
      "resume": "De la salle de bain au grenier.",
      "inclus": [
        "Carrelage",
        "Cloisons, faux plafonds et enduisage des plaques",
        "Isolation des murs et des sols",
        "Salle de bain, douche italienne, sanitaires",
        "Grenier",
        "Escalier en béton"
      ],
      "en_propre": null,
      "segment": "interieur",
      "photo": "photos/sanitaire-08.webp"
    },
    {
      "id": "exterieur",
      "nom": "Aménagements extérieurs",
      "resume": "Terrasses, pavage et abords.",
      "inclus": [
        "Pavage et dallage",
        "Terrasse en pierre, klinkers ou bois",
        "Murets et murs en gabion",
        "Abords de piscine",
        "Carport"
      ],
      "en_propre": null,
      "segment": "exterieur",
      "photo": "photos/exterieur-03.webp"
    }
  ],
  "realisations": [
    {
      "slug": "annexe-bois-terrasse",
      "titre": "Annexe bardée de bois et terrasse",
      "commune": null,
      "annee": null,
      "type": "extension",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Volume à toit plat, bardage bois et panneaux gris, baies vers une terrasse dallée.",
      "photos": [
        {
          "src": "photos/annexe-01.webp",
          "alt": "Annexe à toit plat, bardage bois et panneaux gris, menuiseries non posées",
          "sujet": "Annexe à toit plat, bardage bois et panneaux gris, menuiseries non posées",
          "avant": true
        },
        {
          "src": "photos/annexe-05.webp",
          "alt": "Annexe avec bardage bois, baies vitrées et terrasse en dalles claires",
          "sujet": "Annexe avec bardage bois, baies vitrées et terrasse en dalles claires",
          "avant": false
        },
        {
          "src": "photos/annexe-08.webp",
          "alt": "Détail d'angle d'un bardage en bois",
          "sujet": "Détail d'angle d'un bardage en bois",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    },
    {
      "slug": "annexe-brique-foncee",
      "titre": "Annexe en brique foncée",
      "commune": null,
      "annee": null,
      "type": "extension",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Gros œuvre en blocs et acier, parement en brique foncée.",
      "photos": [
        {
          "src": "photos/annexe-07.webp",
          "alt": "Gros œuvre d'une annexe : blocs et structure métallique",
          "sujet": "Gros œuvre d'une annexe : blocs et structure métallique",
          "avant": true
        },
        {
          "src": "photos/annexe-06.webp",
          "alt": "Gros œuvre : ossature métallique et blocs, baie courbe",
          "sujet": "Gros œuvre : ossature métallique et blocs, baie courbe",
          "avant": true
        },
        {
          "src": "photos/annexe-02.webp",
          "alt": "Annexe en brique foncée, gros œuvre, ouvertures sur jardin",
          "sujet": "Annexe en brique foncée, gros œuvre, ouvertures sur jardin",
          "avant": false
        },
        {
          "src": "photos/annexe-03.webp",
          "alt": "Annexe en brique foncée, volume d'angle",
          "sujet": "Annexe en brique foncée, volume d'angle",
          "avant": false
        },
        {
          "src": "photos/annexe-04.webp",
          "alt": "Annexe en brique foncée vue du jardin",
          "sujet": "Annexe en brique foncée vue du jardin",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    },
    {
      "slug": "maison-brique-baie-cintree",
      "titre": "Maison en brique à grande baie cintrée",
      "commune": null,
      "annee": null,
      "type": "neuf",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Façades en brique, arche coffrée et armée sur place, baie cintrée.",
      "photos": [
        {
          "src": "photos/neuf-05.webp",
          "alt": "Chantier : maison en construction avec échafaudage",
          "sujet": "Chantier : maison en construction avec échafaudage",
          "avant": true
        },
        {
          "src": "photos/neuf-04.webp",
          "alt": "Chantier : coffrage et armature d'une grande arche",
          "sujet": "Chantier : coffrage et armature d'une grande arche",
          "avant": true
        },
        {
          "src": "photos/neuf-01.webp",
          "alt": "Façade en brique avec grande baie cintrée",
          "sujet": "Façade en brique avec grande baie cintrée",
          "avant": false
        },
        {
          "src": "photos/neuf-03.webp",
          "alt": "Façade en brique avec porte d'entrée encadrée de pierre",
          "sujet": "Façade en brique avec porte d'entrée encadrée de pierre",
          "avant": false
        },
        {
          "src": "photos/neuf-07.webp",
          "alt": "Façade en brique, baies en retrait",
          "sujet": "Façade en brique, baies en retrait",
          "avant": false
        },
        {
          "src": "photos/neuf-02.webp",
          "alt": "Pignon en brique avec porte de garage",
          "sujet": "Pignon en brique avec porte de garage",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    },
    {
      "slug": "batiment-en-pierre",
      "titre": "Transformation d'un bâtiment en pierre",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Bâtiment ancien : isolation de façade puis pignon vitré.",
      "photos": [
        {
          "src": "photos/transformation-01.webp",
          "alt": "Ancien bâtiment en pierre avant travaux",
          "sujet": "Ancien bâtiment en pierre avant travaux",
          "avant": true
        },
        {
          "src": "photos/transformation-02.webp",
          "alt": "Même type de bâtiment en cours d'isolation de façade, deux ouvriers",
          "sujet": "Même type de bâtiment en cours d'isolation de façade, deux ouvriers",
          "avant": true
        },
        {
          "src": "photos/transformation-03.webp",
          "alt": "Bâtiment en pierre rénové, pignon vitré",
          "sujet": "Bâtiment en pierre rénové, pignon vitré",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    },
    {
      "slug": "abords-pierre-bleue",
      "titre": "Abords et marches en pierre bleue",
      "commune": null,
      "annee": null,
      "type": "renovation",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Pavage, marches et murets.",
      "photos": [
        {
          "src": "photos/exterieur-01.webp",
          "alt": "Abords côté rue : muret et pavage",
          "sujet": "Abords côté rue : muret et pavage",
          "avant": false
        },
        {
          "src": "photos/exterieur-03.webp",
          "alt": "Perron et marches en pierre bleue",
          "sujet": "Perron et marches en pierre bleue",
          "avant": false
        },
        {
          "src": "photos/exterieur-04.webp",
          "alt": "Marches d'entrée en pierre bleue",
          "sujet": "Marches d'entrée en pierre bleue",
          "avant": false
        },
        {
          "src": "photos/exterieur-05.webp",
          "alt": "Pavage en pierre bleue devant une façade",
          "sujet": "Pavage en pierre bleue devant une façade",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    },
    {
      "slug": "salle-de-bain-sous-toiture",
      "titre": "Salle de bain sous toiture",
      "commune": null,
      "annee": null,
      "type": "interieur",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Douche carrelée, baignoire sous pente et meuble en bois.",
      "photos": [
        {
          "src": "photos/sanitaire-06.webp",
          "alt": "Salle de bain sous toiture avec meuble en bois",
          "sujet": "Salle de bain sous toiture avec meuble en bois",
          "avant": false
        },
        {
          "src": "photos/sanitaire-05.webp",
          "alt": "Baignoire sous pente, tablier foncé",
          "sujet": "Baignoire sous pente, tablier foncé",
          "avant": false
        },
        {
          "src": "photos/sanitaire-08.webp",
          "alt": "Meuble vasque en bois et douche",
          "sujet": "Meuble vasque en bois et douche",
          "avant": false
        },
        {
          "src": "photos/sanitaire-04.webp",
          "alt": "Douche en carrelage foncé et mosaïque",
          "sujet": "Douche en carrelage foncé et mosaïque",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    },
    {
      "slug": "garage-et-piscine",
      "titre": "Garage et piscine",
      "commune": null,
      "annee": null,
      "type": "neuf",
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Fondations, élévation en blocs et plage de piscine.",
      "photos": [
        {
          "src": "photos/garage-piscine-05.webp",
          "alt": "Terrassement et fouilles contre une maison",
          "sujet": "Terrassement et fouilles contre une maison",
          "avant": true
        },
        {
          "src": "photos/garage-piscine-04.webp",
          "alt": "Deux ouvriers au travail sur les fondations",
          "sujet": "Deux ouvriers au travail sur les fondations",
          "avant": true
        },
        {
          "src": "photos/garage-piscine-06.webp",
          "alt": "Dalle de béton coulée et évacuations",
          "sujet": "Dalle de béton coulée et évacuations",
          "avant": true
        },
        {
          "src": "photos/garage-piscine-08.webp",
          "alt": "Piscine avec plage en dalles claires",
          "sujet": "Piscine avec plage en dalles claires",
          "avant": false
        }
      ],
      "illustratif": true,
      "placeholder": true
    }
  ],
  "methode": [
    {
      "n": 1,
      "titre": "Visite",
      "texte": "Visite sur place et écoute du projet.",
      "duree": null,
      "illustratif": true,
      "placeholder": true
    },
    {
      "n": 2,
      "titre": "Devis",
      "texte": "Devis gratuit, clair et détaillé.",
      "duree": null,
      "illustratif": false
    },
    {
      "n": 3,
      "titre": "Préparation",
      "texte": "Planning et démarches préalables au chantier.",
      "duree": null,
      "illustratif": true,
      "placeholder": true
    },
    {
      "n": 4,
      "titre": "Chantier",
      "texte": "Présence quotidienne du patron, travail contrôlé étape après étape.",
      "duree": null,
      "illustratif": false
    },
    {
      "n": 5,
      "titre": "Réception",
      "texte": "Réception des travaux avec le client.",
      "duree": null,
      "illustratif": true,
      "placeholder": true
    }
  ],
  "garanties": [
    {
      "nom": "Entreprise inscrite à la BCE",
      "detail": "0886.342.250, statut actif, assujettie à la TVA",
      "preuve": "KBO Public Search"
    },
    {
      "nom": "Accès à la profession",
      "detail": "Capacités entrepreneuriales enregistrées depuis 2010 : gros œuvre, toiture, menuiserie, carrelage, plafonnage, finition, sanitaire, électrotechnique, entreprise générale",
      "preuve": "KBO Public Search"
    }
  ],
  "equipe": [
    {
      "nom": "Eric Depasse",
      "role": "Fondateur, bachelier en construction, présent sur chantier",
      "photo": null
    },
    {
      "nom": "Deux ouvriers qualifiés",
      "role": "Ouvriers",
      "photo": null
    },
    {
      "nom": "Un apprenti",
      "role": "Apprenti",
      "photo": null
    }
  ],
  "experience_annees": 25,
  "engagements": [
    "Qualité du travail",
    "Écoute",
    "Présence sur le terrain",
    "Transparence : des échanges clairs, du devis à la fin du chantier",
    "Passion du métier"
  ],
  "partenaires": null,
  "avis": null,
  "aides": [
    {
      "nom": "TVA à 6 %",
      "texte": "Taux réduit possible pour la rénovation d'une habitation privée, sous conditions.",
      "lien_officiel": "https://finances.belgium.be/fr/particuliers/habitation/tva",
      "illustratif": true,
      "placeholder": true
    }
  ],
  "faq": [
    {
      "q": "Le devis est-il gratuit ?",
      "r": "Oui, l'entreprise annonce un devis gratuit."
    },
    {
      "q": "Où intervenez-vous ?",
      "r": "Autour de Malonne, en province de Namur, dans le Hainaut et le Brabant wallon."
    },
    {
      "q": "Qui suit le chantier ?",
      "r": "Le patron est présent chaque jour sur le chantier."
    }
  ],
  "chantiers_en_cours": null,
  "recrutement": null,
  "devis": {
    "champs": [
      "type_travaux",
      "commune",
      "surface",
      "budget",
      "echeance",
      "message",
      "pieces_jointes"
    ],
    "delai_reponse": null,
    "visite_gratuite": null
  }
};

export const description = `${site.entreprise.nom}, entreprise générale à ${site.entreprise.adresse.commune} : construction, rénovation et extensions. Devis au ${site.entreprise.telephone}.`;
export const adresseLigne = () => { const a = site.entreprise.adresse; return `${a.rue}, ${a.cp} ${a.commune}`; };
export const telHref = () => `tel:+32${site.entreprise.telephone.replace(/\D/g, '').replace(/^0/, '')}`;

/** Dimensions des fichiers de public/photos/ (width/height obligatoires sur chaque <img>). */
export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  "photos/annexe-01.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-02.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-03.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-04.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-05.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-06.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-07.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/annexe-08.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/exterieur-01.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/exterieur-03.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/exterieur-04.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/exterieur-05.webp": {
    "largeur": 1600,
    "hauteur": 1000
  },
  "photos/garage-piscine-04.webp": {
    "largeur": 800,
    "hauteur": 450
  },
  "photos/garage-piscine-05.webp": {
    "largeur": 1600,
    "hauteur": 900
  },
  "photos/garage-piscine-06.webp": {
    "largeur": 1600,
    "hauteur": 900
  },
  "photos/garage-piscine-08.webp": {
    "largeur": 1600,
    "hauteur": 900
  },
  "photos/neuf-01.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/neuf-02.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/neuf-03.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/neuf-04.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/neuf-05.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/neuf-07.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/sanitaire-04.webp": {
    "largeur": 900,
    "hauteur": 1200
  },
  "photos/sanitaire-05.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/sanitaire-06.webp": {
    "largeur": 1600,
    "hauteur": 1200
  },
  "photos/sanitaire-08.webp": {
    "largeur": 900,
    "hauteur": 1200
  },
  "photos/transformation-01.webp": {
    "largeur": 673,
    "hauteur": 1196
  },
  "photos/transformation-02.webp": {
    "largeur": 1692,
    "hauteur": 954
  },
  "photos/transformation-03.webp": {
    "largeur": 672,
    "hauteur": 1048
  }
};

// ---------------------------------------------------------------------------------------------------------------
// La revue « Maison par maison » : un numéro par réalisation. Tout ce qui change d'un client à l'autre est ici.
// L'ordre du tableau donne le numéro (N° 01, 02...). Titres et textes sont rédigés d'après les seuls sujets des
// photos (illustratif : à confirmer par l'entreprise). Photo introuvable ou champ inconnu : rien n'est rendu.
// ---------------------------------------------------------------------------------------------------------------
export interface Numero {
  slug: string; // slug de site.realisations
  titre: string;
  couverture: { src: string; position: string; mobile?: string; teinte?: string }; // recadrage 4:5 (object-position) ; teinte : force la bande si la teinte calculée trompe
  chapeau: string;
  article: string[]; // 80 à 120 mots au total, illustratif
  photos: string[]; // 3 à 5, la première est la grande photo du triptyque
  services: string[]; // id de site.services
  credit: string | null; // photographe : rendu seulement s'il est connu
}

export const magazine = {
  titre: 'Maison par maison',
  sousTitre: 'Les réalisations, une maison par numéro',
  aLaUne: 'maison-brique-baie-cintree', // N° 01 (premier du tableau) ; aucune date connue : « à la une », jamais « dernier »
  // Phrase du bloc « Parler de votre maison » : devis gratuit et présence sur chantier sont au dossier.
  rencontrer: 'Le devis est gratuit et le patron est présent chaque jour sur le chantier.' as string | null,
  // Page entreprise : titre et phrase de présence (au dossier), à adapter pour un autre client.
  entrepriseTitre: 'Le patron est sur le chantier',
  presence: 'Il est présent chaque jour sur le chantier, avec son équipe.' as string | null,
  photosPubliees: 'Photos publiées par l’entreprise sur son site.' as string | null,
};

export const libellesType: Record<Realisation['type'], string> = {
  neuf: 'Construction neuve', extension: 'Extension', renovation: 'Rénovation', interieur: 'Aménagement intérieur', energetique: 'Isolation et énergie',
};

export const numeros: Numero[] = [
  {
    slug: 'maison-brique-baie-cintree',
    titre: 'Une baie cintrée en brique',
    couverture: { src: 'photos/neuf-07.webp', position: '40% 50%', mobile: 'photos/neuf-07-une.webp' }, // à la une : façade que n'ouvre aucun autre gabarit (neuf-01 ouvre d10)
    chapeau: 'Une maison en brique aux tons mêlés : une grande arche vitrée d’un côté, des baies en retrait de l’autre.',
    article: [
      'Tout tient dans l’arche. Avant la brique, il y a le coffrage en bois et les armatures en acier, montés à la forme exacte de la courbe, au milieu des échafaudages et des pignons encore nus.',
      'Une fois terminée, la baie cintrée occupe toute la hauteur du pignon et se partage en petits carreaux. Autour d’elle, les façades en brique aux tons mêlés reçoivent une porte d’entrée encadrée de pierre et des baies posées en retrait, qui donnent de l’ombre à la façade arrière.',
    ],
    photos: ['photos/neuf-03.webp', 'photos/neuf-04.webp', 'photos/neuf-05.webp', 'photos/neuf-01.webp', 'photos/neuf-07.webp'],
    services: ['construction-neuve'],
    credit: null,
  },
  {
    slug: 'annexe-bois-terrasse',
    titre: 'Une annexe habillée de bois',
    couverture: { src: 'photos/annexe-05.webp', position: '45% 50%' },
    chapeau: 'Un volume à toit plat, du bois en bandeau et de grandes baies sur la terrasse.',
    article: [
      'L’annexe se lit d’un coup d’œil : un toit plat, un bandeau de bois vertical et des panneaux gris. Côté jardin, les grandes baies vitrées descendent jusqu’au sol et ouvrent l’intérieur sur une terrasse en grandes dalles claires.',
      'Sur la photo de chantier, les menuiseries ne sont pas encore posées : on voit la découpe de l’ouverture et le pan incliné du bardage qui encadre le pignon. De près, l’angle montre des lames de bois qui se rejoignent en épi.',
    ],
    photos: ['photos/annexe-05.webp', 'photos/annexe-08.webp', 'photos/annexe-01.webp'],
    services: ['extensions', 'toiture-facade', 'exterieur'],
    credit: null,
  },
  {
    slug: 'annexe-brique-foncee',
    titre: 'La brique foncée',
    couverture: { src: 'photos/annexe-04.webp', position: '20% 50%', teinte: '#57423A' }, // la haie tirait la teinte vers le vert : brique foncée
    chapeau: 'Une annexe basse en brique sombre, du gros œuvre au volume fini.',
    article: [
      'Le numéro commence par le squelette : des murs en blocs, une structure métallique rouge et le tracé d’une baie courbe qui se devine déjà sur la dalle. C’est le moment du gros œuvre, celui que l’on ne voit plus ensuite.',
      'Viennent les façades en brique foncée. Le volume reste bas, couvert d’un toit plat, avec des ouvertures découpées vers le jardin et un coin abrité porté par de fins montants. La terre retournée tout autour attend encore ses abords et ses plantations.',
    ],
    photos: ['photos/annexe-02.webp', 'photos/annexe-06.webp', 'photos/annexe-07.webp', 'photos/annexe-03.webp', 'photos/annexe-04.webp'],
    services: ['extensions', 'construction-neuve'],
    credit: null,
  },
  {
    slug: 'batiment-en-pierre',
    titre: 'Un pignon vitré dans la pierre',
    couverture: { src: 'photos/transformation-03.webp', position: '50% 30%' },
    chapeau: 'Un bâtiment ancien, isolé puis ouvert sous sa toiture.',
    article: [
      'La première photo montre le bâtiment tel qu’il était : un pignon de pierre sombre, au bout d’une allée de dalles. La deuxième montre le chantier, avec la façade couverte d’isolant et le haut du pignon bâché.',
      'La troisième montre le résultat : un grand triangle vitré sous la toiture, une petite avancée en pierre percée d’un oculus, une porte en bois et une aile en brique. L’ancien et le neuf tiennent sur la même façade, chacun avec sa matière, sans se confondre.',
    ],
    photos: ['photos/transformation-03.webp', 'photos/transformation-01.webp', 'photos/transformation-02.webp'],
    services: ['renovation', 'toiture-facade'],
    credit: null,
  },
  {
    slug: 'abords-pierre-bleue',
    titre: 'La pierre bleue à l’entrée',
    couverture: { src: 'photos/exterieur-03.webp', position: '30% 50%' },
    chapeau: 'Des marches, un perron et un pavage qui accompagnent la façade.',
    article: [
      'Ce numéro reste au ras du sol. Devant une porte en bois et son encadrement de pierre, des marches en pierre bleue montent en deux temps, bordées de murets sombres.',
      'Le même matériau se prolonge en pavage le long de la façade, avec ses joints réguliers et ses formats qui changent d’une surface à l’autre. Côté rue, un muret et des bacs plantés dessinent la limite de la propriété. On regarde les angles, les nez de marche et la manière dont le sol rejoint les murs.',
    ],
    photos: ['photos/exterieur-04.webp', 'photos/exterieur-05.webp', 'photos/exterieur-01.webp', 'photos/exterieur-03.webp'],
    services: ['exterieur'],
    credit: null,
  },
  {
    slug: 'salle-de-bain-sous-toiture',
    titre: 'Un bain sous la pente',
    couverture: { src: 'photos/sanitaire-05.webp', position: '50% 50%' },
    chapeau: 'Une salle de bain logée sous la toiture, en carrelage foncé et mosaïque.',
    article: [
      'La pente du toit n’est pas un obstacle : la baignoire s’y glisse, avec son tablier en grands carreaux foncés et une tablette en mosaïque qui court derrière la robinetterie. Une poutre en bois marque le haut de la pièce.',
      'À côté, la douche reprend les carreaux sombres, traversés d’une bande de mosaïque verticale, et un meuble vasque en bois suspendu réchauffe le mur blanc. Le sol, sur les photos, attend encore son revêtement final : le numéro s’arrête juste avant.',
    ],
    photos: ['photos/sanitaire-05.webp', 'photos/sanitaire-08.webp', 'photos/sanitaire-04.webp'],
    services: ['interieur'],
    credit: null,
  },
  {
    slug: 'garage-et-piscine',
    titre: 'Garage, dalle et piscine',
    couverture: { src: 'photos/garage-piscine-08.webp', position: '60% 50%' },
    chapeau: 'Des fondations contre la maison jusqu’à la plage de la piscine.',
    article: [
      'Ici, le chantier se suit dans l’ordre. On creuse d’abord le long de la maison, on tend les repères et on prépare les fouilles. Deux ouvriers travaillent ensuite sur les premiers blocs, au pied d’un tas de sable.',
      'La dalle en béton est coulée, traversée par les évacuations qui dépassent encore. Plus loin, le numéro se termine au bord de l’eau : une piscine rectangulaire entourée de grandes dalles claires, un muret en pierre et une haie au fond du jardin.',
    ],
    photos: ['photos/garage-piscine-08.webp', 'photos/garage-piscine-05.webp', 'photos/garage-piscine-06.webp', 'photos/garage-piscine-04.webp'],
    services: ['extensions', 'construction-neuve', 'exterieur'],
    credit: null,
  },
];

export const numeroDe = (slug: string) => numeros.findIndex((n) => n.slug === slug) + 1;
export const fmtNumero = (i: number) => `N° ${String(i).padStart(2, '0')}`;
export const realisationDe = (slug: string) => site.realisations.find((r) => r.slug === slug)!;
export const photoDe = (src: string) => site.realisations.flatMap((r) => r.photos).find((p) => p.src === src)!;
