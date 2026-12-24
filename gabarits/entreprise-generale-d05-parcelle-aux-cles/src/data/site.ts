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
export interface Service { id: string; nom: string; resume: string; inclus: string[]; en_propre: boolean | null; segment: string; photo: string | null }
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
  experience_annees: number | null; // expérience du fondateur, pas l’âge de l’entreprise
  /** Révision finale (revue de collection, défaut commun 2) : titre et phrase de preuve, mot pour mot du site client. */
  engagements: { titre: string; texte: string }[];
  partenaires: { nom: string; type: string; url: string | null }[] | null;
  avis: { texte: string; auteur: string; source: string; note: number | null }[] | null;
  aides: (Marque & { nom: string; texte: string; lien_officiel: string })[];
  faq: { q: string; r: string; illustratif?: boolean }[];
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
      "photo": "photos/neuf-05.webp"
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
      "photo": "photos/sanitaire-06.webp"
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
          "alt": "Détail d’angle d’un bardage en bois",
          "sujet": "Détail d’angle d’un bardage en bois",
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
          "alt": "Gros œuvre d’une annexe : blocs et structure métallique",
          "sujet": "Gros œuvre d’une annexe : blocs et structure métallique",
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
          "alt": "Annexe en brique foncée, volume d’angle",
          "sujet": "Annexe en brique foncée, volume d’angle",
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
          "alt": "Chantier : coffrage et armature d’une grande arche",
          "sujet": "Chantier : coffrage et armature d’une grande arche",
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
          "alt": "Façade en brique avec porte d’entrée encadrée de pierre",
          "sujet": "Façade en brique avec porte d’entrée encadrée de pierre",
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
      "titre": "Transformation d’un bâtiment en pierre",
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
          "alt": "Même type de bâtiment en cours d’isolation de façade, deux ouvriers",
          "sujet": "Même type de bâtiment en cours d’isolation de façade, deux ouvriers",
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
          "alt": "Marches d’entrée en pierre bleue",
          "sujet": "Marches d’entrée en pierre bleue",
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
    { "titre": "La qualité du travail", "texte": "Des finitions soignées et durables." },
    { "titre": "L’écoute", "texte": "Comprendre vos besoins pour mieux les réaliser." },
    { "titre": "La présence sur le terrain", "texte": "Un suivi constant et rigoureux." },
    { "titre": "La transparence", "texte": "Des échanges clairs, du devis à la fin de chantier." },
    { "titre": "La passion du métier", "texte": "Car construire, c’est plus qu’un travail, c’est une vocation." }
  ],
  "partenaires": null,
  "avis": null,
  "aides": [
    {
      "nom": "TVA à 6 %",
      "texte": "Taux réduit possible pour la rénovation d’une habitation privée, sous conditions.",
      "lien_officiel": "https://finances.belgium.be/fr/particuliers/habitation/tva",
      "illustratif": true,
      "placeholder": true
    }
  ],
  "faq": [
    {
      "q": "Le devis est-il gratuit ?",
      "r": "Oui, l’entreprise annonce un devis gratuit."
    },
    {
      "q": "Où intervenez-vous ?",
      "r": "Autour de Malonne, en province de Namur, dans le Hainaut et le Brabant wallon."
    },
    {
      "q": "Qui suit le chantier ?",
      "r": "Le patron est présent chaque jour sur le chantier."
    },
    {
      "q": "Quand le chantier peut-il commencer ?",
      "r": "La date se fixe après la visite et l’accord sur le devis, selon le planning de l’équipe et les éventuels permis.",
      "illustratif": true
    },
    {
      "q": "Faut-il un permis d’urbanisme ?",
      "r": "Une construction neuve ou une extension en demande généralement un ; certains petits travaux en sont dispensés. On le vérifie avec vous à la visite, le dossier reste à votre nom.",
      "illustratif": true
    },
    {
      "q": "La TVA à 6 % s’applique-t-elle ?",
      "r": "Pour la rénovation d’une habitation privée, le taux réduit peut s’appliquer sous conditions (voir le site du SPF Finances).",
      "illustratif": true
    },
    {
      "q": "Peut-on habiter la maison pendant les travaux ?",
      "r": "Souvent oui pour une extension ou une annexe : les zones de chantier et les accès sont organisés avec vous avant de commencer.",
      "illustratif": true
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
  "photos/exterieur-07.webp": { "largeur": 1600, "hauteur": 900 },
  "photos/neuf-08.webp": { "largeur": 1600, "hauteur": 1200 },
  "photos/neuf-06.webp": { "largeur": 1600, "hauteur": 1200 },
  "photos/garage-piscine-07.webp": { "largeur": 1600, "hauteur": 900 },
  "photos/garage-piscine-03.webp": { "largeur": 800, "hauteur": 450 },
  "photos/garage-piscine-02.webp": { "largeur": 309, "hauteur": 550 },
  "photos/garage-piscine-01.webp": { "largeur": 800, "hauteur": 450 },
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
    "largeur": 849,
    "hauteur": 1200
  },
  "photos/transformation-02.webp": {
    "largeur": 1600,
    "hauteur": 1132
  },
  "photos/transformation-03.webp": {
    "largeur": 849,
    "hauteur": 1200
  }
};

// ---------------------------------------------------------------------------------------------------------------
// Parcours « De la parcelle aux clés » : les étapes d’un chantier, avec les photos de plusieurs chantiers.
// Chaque légende = sujet de la photo (client/photos/index.json) + album d’origine. Les photos d’une étape ne
// viennent pas forcément d’un seul chantier. Les textes « ce qui se fait » sont des exemples (illustratif) ;
// `auDossier` reprend les travaux annoncés par l’entreprise. Aucune durée.
export interface PhotoEtape { src: string; sujet: string; album: string; format: 'grand' | 'moyen' | 'petit' }
export interface Etape extends Marque {
  id: string; n: string; titre: string; aplat: 'terre' | 'terre-2' | 'beton' | 'beton-2' | 'brique-2' | 'brique';
  texte: string; auDossier: string[]; photos: PhotoEtape[];
  /** Composition des photos (desktop) : une par étape pour varier le rythme. */
  compo: 'plein' | 'duo' | 'detail' | 'triptyque' | 'cote' | 'inverse';
  /** Relance propre à l’étape, au pied des photos. */
  relance: string;
}
const GP = 'Garage et piscine';
const NC = 'Nouvelle construction';
export const etapes: Etape[] = [
  { id: 'terrassement', compo: 'plein', relance: 'Votre terrain attend la pelle\u00a0?', n: '01', titre: 'Terrassement', aplat: 'terre', illustratif: true,
    texte: 'On implante le volume sur le terrain, on creuse les fouilles et on évacue les terres avant de construire.',
    auDossier: ['Terrassement de petite envergure', 'Nivellement'],
    photos: [{ src: 'photos/garage-piscine-05.webp', sujet: 'Terrassement et fouilles contre une maison', album: GP, format: 'grand' }] },
  { id: 'fondations', compo: 'duo', relance: 'Vos plans sont prêts\u00a0?', n: '02', titre: 'Fondations', aplat: 'terre-2', illustratif: true,
    texte: 'Le coffrage et les armatures préparent les fondations, qui portent ensuite les murs. L\u2019égouttage se prévoit à ce stade.',
    auDossier: ['Égouttage'],
    photos: [
      { src: 'photos/garage-piscine-04.webp', sujet: 'Deux ouvriers au travail sur les fondations', album: GP, format: 'petit' },
      { src: 'photos/garage-piscine-02.webp', sujet: 'Coffrage et ferraillage d\u2019une fondation', album: GP, format: 'petit' },
    ] },
  { id: 'dalle', compo: 'detail', relance: 'Une dalle pour une annexe ou un garage\u00a0?', n: '03', titre: 'Dalle', aplat: 'beton', illustratif: true,
    texte: 'Le treillis d\u2019armature est posé, les évacuations passent sous la dalle, puis le béton est coulé et mis à niveau.',
    auDossier: ['Dalle en béton'],
    photos: [
      { src: 'photos/garage-piscine-06.webp', sujet: 'Dalle de béton coulée et évacuations', album: GP, format: 'grand' },
      { src: 'photos/garage-piscine-01.webp', sujet: 'Treillis d\u2019armature avant coulage d\u2019une dalle', album: GP, format: 'petit' },
    ] },
  { id: 'elevation', compo: 'triptyque', relance: 'Des murs à monter\u00a0?', n: '04', titre: 'Élévation', aplat: 'beton-2', illustratif: true,
    texte: 'Les murs montent rang par rang. Les échafaudages suivent la hauteur et les ouvertures se dessinent.',
    auDossier: ['Maçonnerie en blocs, briques, pierre, pierre bleue', 'Ossature bois'],
    photos: [
      { src: 'photos/garage-piscine-07.webp', sujet: 'Mur en blocs en cours d\u2019élévation', album: GP, format: 'grand' },
      { src: 'photos/exterieur-07.webp', sujet: 'Annexe en brique claire en construction, échafaudage', album: 'Aménagement extérieur', format: 'moyen' },
      { src: 'photos/garage-piscine-03.webp', sujet: 'Murs en brique montés sous échafaudage', album: GP, format: 'petit' },
    ] },
  { id: 'arche-et-baies', compo: 'cote', relance: 'Une baie à ouvrir dans un mur existant\u00a0?', n: '05', titre: 'Arche et baies', aplat: 'brique-2', illustratif: true,
    texte: 'Les grandes ouvertures se préparent avec un coffrage, des armatures ou une structure métallique avant de recevoir les menuiseries.',
    auDossier: ['Ouverture de baies'],
    photos: [
      { src: 'photos/neuf-04.webp', sujet: 'Chantier : coffrage et armature d\u2019une grande arche', album: NC, format: 'grand' },
      { src: 'photos/annexe-06.webp', sujet: 'Gros œuvre : ossature métallique et blocs, baie courbe', album: 'Annexe', format: 'moyen' },
    ] },
  { id: 'facade', compo: 'inverse', relance: 'Une façade à terminer\u00a0?', n: '06', titre: 'Façade', aplat: 'brique', illustratif: true,
    texte: 'Le parement, les seuils et les finitions extérieures ferment la maison et lui donnent son visage.',
    auDossier: ['Maçonnerie en briques et pierre bleue', 'Bardage bois ou Eternit'],
    photos: [
      { src: 'photos/neuf-05.webp', sujet: 'Chantier : maison en construction avec échafaudage', album: NC, format: 'grand' },
      { src: 'photos/neuf-06.webp', sujet: 'Chantier : pignons et échafaudage', album: NC, format: 'moyen' },
    ] },
];

/** La maison à la baie cintrée : une seule façade, deux vues. Aucun statut « livrée » (non prouvé). */
export const baie: PhotoEtape[] = [
  { src: 'photos/neuf-01.webp', sujet: 'Façade en brique avec grande baie cintrée', album: NC, format: 'grand' },
  { src: 'photos/neuf-08.webp', sujet: 'Façade en brique, baie cintrée et menuiseries', album: NC, format: 'petit' },
];

/** Avant de commencer : trois des cinq temps de la méthode (visite et préparation illustratives). */
type Temps = (typeof site.methode)[number];
const m = (n: number) => site.methode.find((x) => x.n === n)!;
/** Avant de commencer : visite, devis, puis les démarches (permis et aides, planning : textes d’exemple) et la préparation. */
export const avantChantier: Temps[] = [
  m(1), m(2),
  { n: 11, titre: 'Permis et aides', texte: 'On vérifie avec vous si les travaux demandent un permis d\u2019urbanisme et quelles primes régionales peuvent s\u2019appliquer. Le dossier reste à votre nom.', duree: null, illustratif: true },
  { n: 12, titre: 'Planning', texte: 'Les dates de chaque étape sont fixées avec vous avant le premier coup de pelle, puis tenues à jour pendant le chantier.', duree: null, illustratif: true },
  m(3),
];
/** Le chantier et la réception (page Les étapes) : réception provisoire puis définitive (textes d’exemple). */
export const apresChantier: Temps[] = [
  m(4),
  { n: 13, titre: 'Réception provisoire', texte: 'À la fin des travaux, on fait le tour du chantier avec vous et on note les éventuelles remarques à lever.', duree: null, illustratif: true },
  { n: 14, titre: 'Réception définitive', texte: 'Après le délai convenu dans le contrat, souvent un an, une seconde visite clôt le chantier.', duree: null, illustratif: true },
];
