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
export interface Photo { src: string; alt: string; sujet: string; avant: boolean; autre_chantier?: boolean }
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
  engagements: { titre: string; texte: string }[]; // repris mot pour mot du site de l'entreprise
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
          "avant": true,
          "autre_chantier": true
        },
        {
          "src": "photos/transformation-02.webp",
          "alt": "Bâtiment en pierre en cours d’isolation de façade, deux ouvriers",
          "sujet": "Bâtiment en pierre en cours d’isolation de façade, deux ouvriers",
          "avant": true,
          "autre_chantier": true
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
    "hauteur": 764
  },
  "photos/garage-piscine-06.webp": {
    "largeur": 1600,
    "hauteur": 764
  },
  "photos/garage-piscine-08.webp": {
    "largeur": 1600,
    "hauteur": 762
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
    "hauteur": 1015
  },
  "photos/sanitaire-05.webp": {
    "largeur": 1600,
    "hauteur": 1030
  },
  "photos/sanitaire-06.webp": {
    "largeur": 1600,
    "hauteur": 1030
  },
  "photos/sanitaire-08.webp": {
    "largeur": 900,
    "hauteur": 1031
  },
  "photos/transformation-01.webp": {
    "largeur": 677,
    "hauteur": 1032
  },
  "photos/transformation-02.webp": {
    "largeur": 1600,
    "hauteur": 858
  },
  "photos/transformation-03.webp": {
    "largeur": 677,
    "hauteur": 1031
  }
};

// ---------------------------------------------------------------------------------------------------------------
// Propre au gabarit d07 « Pierre du pays » : trois matières (une façade + un détail réel chacune) et textes de page.
// Pour adapter : remplacer les photos plein cadre (photos/plein/<nom>-960|1600|1920.webp) et les détails 4:5.

export type IdMatiere = 'brique' | 'pierre-bleue' | 'bois';
/** Photo plein cadre servie en 960, 1600 et, si `largeur` le permet, 1920 px : photos/plein/<nom>-<largeur>.webp */
export interface PleinCadre { nom: string; largeur: number; hauteur: number; alt: string; position: string }
/** srcset d'une photo plein cadre : 960, 1600, puis 1920 si la source fait au moins 1920 px de large. */
export const srcsetPlein = (p: PleinCadre, asset: (chemin: string) => string) =>
  [960, 1600, ...(p.largeur >= 1920 ? [1920] : [])].map((w) => `${asset(`photos/plein/${p.nom}-${w}.webp`)} ${w}w`).join(', ');
/** Façade d'accueil : à partir de 1200 px, demander la variante 1920 (la 1600 paraît molle en plein cadre 1440). */
export const sizesFacade = '(min-width: 1200px) 1920px, 100vw';
export interface Matiere {
  id: IdMatiere; nom: string; phrase: string;
  detail: { src: string; alt: string; legende: string };
  facade: PleinCadre;
  realisation: string; // slug
  travaux: string[]; // repris des services publiés par l'entreprise
}

export const matieres: Matiere[] = [
  {
    id: 'pierre-bleue', nom: 'Pierre bleue',
    phrase: 'La marche, sa contremarche et le pavé devant le seuil.',
    detail: { src: 'photos/detail/pierre-bleue.webp', alt: 'Détail : marches d’entrée en pierre bleue', legende: 'Marches d’entrée en pierre bleue' },
    facade: { nom: 'exterieur-03', largeur: 1920, hauteur: 1200, alt: 'Perron et marches en pierre bleue devant une porte en bois', position: '50% 62%' },
    realisation: 'abords-pierre-bleue',
    travaux: ['Maçonnerie en pierre et pierre bleue', 'Pavage et dallage', 'Terrasse en pierre'],
  },
  {
    id: 'brique', nom: 'Brique',
    phrase: 'L’appareil qui tourne autour de la baie cintrée.',
    detail: { src: 'photos/detail/brique.webp', alt: 'Détail : brique autour d’une baie cintrée et descente d’eau', legende: 'Brique autour d’une baie cintrée' },
    facade: { nom: 'neuf-01', largeur: 1600, hauteur: 1200, alt: 'Façade en brique avec grande baie cintrée', position: '50% 34%' },
    realisation: 'maison-brique-baie-cintree',
    travaux: ['Maçonnerie en briques et en blocs', 'Ouverture de baies', 'Dalle en béton et égouttage'],
  },
  {
    id: 'bois', nom: 'Bois',
    phrase: 'L’angle du bardage, là où les lames se rencontrent.',
    detail: { src: 'photos/detail/bois.webp', alt: 'Détail : angle d’un bardage en bois vu de dessous', legende: 'Angle d’un bardage en bois' },
    facade: { nom: 'annexe-05', largeur: 1920, hauteur: 1200, alt: 'Annexe avec bardage bois, baies vitrées et terrasse en dalles claires', position: '50% 45%' },
    realisation: 'annexe-bois-terrasse',
    travaux: ['Ossature bois', 'Bardage bois', 'Terrasse en bois'],
  },
];

/** Matières visibles sur les photos de chaque réalisation (lecture des photos : à confirmer par l'entreprise). */
export const matieresVues: Record<string, string[]> = {
  'maison-brique-baie-cintree': ['Brique', 'Pierre bleue'],
  'abords-pierre-bleue': ['Pierre bleue'],
  'annexe-bois-terrasse': ['Bois', 'Dalles claires'],
  'annexe-brique-foncee': ['Brique foncée', 'Blocs', 'Acier'],
  'batiment-en-pierre': ['Pierre', 'Brique', 'Vitrage'],
  'salle-de-bain-sous-toiture': ['Carrelage', 'Bois'],
  'garage-et-piscine': ['Blocs', 'Béton'],
};

/** Fiche chiffrée d'EXEMPLE (aucune donnée publiée par l'entreprise) : toujours affichée sous la pastille « exemple ». */
// Commune, année et contrainte résolue : exemples repris de la collection (d06), aucun publié par l'entreprise.
export const ficheExemple: Record<string, { commune: string; annee: number; contrainte: string; surface: string; duree: string }> = {
  'maison-brique-baie-cintree': { commune: 'Malonne', annee: 2022, contrainte: 'Linteau cintré de la grande baie', surface: '165 m²', duree: '11 mois' },
  'abords-pierre-bleue': { commune: 'Jambes', annee: 2021, contrainte: 'Terrain en pente, marches à reprendre', surface: '60 m² d’abords', duree: '3 semaines' },
  'annexe-bois-terrasse': { commune: 'Floreffe', annee: 2021, contrainte: 'Raccord de la toiture à la maison existante', surface: '28 m²', duree: '4 mois' },
  'annexe-brique-foncee': { commune: 'Profondeville', annee: 2020, contrainte: 'Fondations le long du mur mitoyen', surface: '35 m²', duree: '5 mois' },
  'batiment-en-pierre': { commune: 'Wépion', annee: 2019, contrainte: 'Murs de pierre gardés pendant la transformation', surface: '120 m²', duree: '9 mois' },
  'salle-de-bain-sous-toiture': { commune: 'Namur', annee: 2023, contrainte: 'Hauteur réduite sous la toiture', surface: '9 m²', duree: '5 semaines' },
  'garage-et-piscine': { commune: 'Bois-de-Villers', annee: 2022, contrainte: 'Accès des engins au fond du terrain', surface: '45 m² et bassin 8 × 4 m', duree: '4 mois' },
};

/** Délai de réponse et durées des étapes : EXEMPLES à confirmer par l'entreprise (marqués à l'écran). */
export const delaiReponse = 'Réponse sous deux jours ouvrables.';
export const dureesEtapes: Record<number, string> = { 1: 'une heure sur place', 2: 'sous dix jours', 3: 'deux à six semaines', 4: 'selon le projet', 5: 'une demi-journée' };
/** Assurances : non publiées par l'entreprise, à confirmer. */
export const assurances = [
  { nom: 'Responsabilité décennale (loi Peeters)', detail: 'Obligatoire en Belgique pour les travaux d’habitation soumis à l’intervention d’un architecte (loi du 31 mai 2017) : attestation jointe au devis.' },
  { nom: 'Responsabilité civile professionnelle', detail: 'Couvre les dommages causés à des tiers pendant le chantier : attestation jointe au devis.' },
];

/** Ordre d'affichage : les trois matières d'abord. */
export const ordre = ['maison-brique-baie-cintree', 'abords-pierre-bleue', 'annexe-bois-terrasse', 'annexe-brique-foncee', 'batiment-en-pierre', 'salle-de-bain-sous-toiture', 'garage-et-piscine'];
export const realisations = () => ordre.map((s) => site.realisations.find((r) => r.slug === s)!).filter(Boolean);

export const libellesType: Record<Realisation['type'], string> = {
  renovation: 'Rénovation', extension: 'Extension', neuf: 'Construction neuve', energetique: 'Énergie', interieur: 'Aménagement intérieur',
};

export const textes = {
  titre: 'Une maison se juge au détail.',
  sousTitre: 'Construction, rénovation et extensions, à Malonne.',
  projet: {
    // La façade d'ouverture est en pierre bleue (exterieur-03) : le projet mis en avant est en brique, sans reprendre neuf-01.
    slug: 'maison-brique-baie-cintree',
    photo: { nom: 'neuf-07', largeur: 1600, hauteur: 1200, alt: 'Façade en brique, baies en retrait', position: '50% 50%' } as PleinCadre,
  },
  rencontre: {
    titre: 'Eric Depasse suit le chantier.',
    texte: 'Fondateur de l’entreprise et bachelier en construction, il est présent sur chantier.',
    devis: 'Devis gratuit, clair et détaillé.',
    visite: 'Une visite sur place pour commencer.', // exemple : étape non publiée par l'entreprise
  },
  savoirFaire: { titre: 'Trois matières, vues de près.', intro: 'Pour chacune, un détail photographié sur un chantier de l’entreprise et ce qu’elle propose.' },
  realisations: { titre: 'Réalisations', intro: 'Les photos viennent des chantiers de l’entreprise. Titres et descriptifs sont des exemples à confirmer.' },
  entreprise: { titre: 'Eric Depasse, à Malonne.', intro: 'Une entreprise générale en personne physique, créée en 2010 par son fondateur.' },
  rendezVous: { titre: 'Prendre rendez-vous', intro: 'Appelez, ou préparez un e-mail avec les quelques informations ci-dessous.' },
  erreur: 'Rien à voir ici, sauf la brique.',
};
