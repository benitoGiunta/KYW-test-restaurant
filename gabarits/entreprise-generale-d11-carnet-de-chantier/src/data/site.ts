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
  experience_annees: number | null; // expérience du fondateur, pas l'âge de l'entreprise
  engagements: { titre: string; texte: string }[];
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
    {"titre": "La qualité du travail", "texte": "Des finitions soignées et durables."},
    {"titre": "L’écoute", "texte": "Comprendre vos besoins pour mieux les réaliser."},
    {"titre": "La présence sur le terrain", "texte": "Un suivi constant et rigoureux."},
    {"titre": "La transparence", "texte": "Des échanges clairs, du devis à la fin de chantier."},
    {"titre": "La passion du métier", "texte": "Car construire, c’est plus qu’un travail, c’est une vocation."}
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
export const dimensions: Record<string, { largeur: number; hauteur: number; petite: number }> = {"photos/neuf-05.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-06.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-03.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-04.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-01.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-08.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-02.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/neuf-07.webp": {"largeur": 1600, "hauteur": 1200, "petite": 960}, "photos/annexe-07.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-06.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-02.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-03.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-04.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-01.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-05.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/annexe-08.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/transformation-01.webp": {"largeur": 677, "hauteur": 1037, "petite": 677}, "photos/transformation-02.webp": {"largeur": 1421, "hauteur": 902, "petite": 960}, "photos/transformation-03.webp": {"largeur": 677, "hauteur": 1036, "petite": 677}, "photos/transformation-04.webp": {"largeur": 900, "hauteur": 1024, "petite": 900}, "photos/transformation-07.webp": {"largeur": 1444, "hauteur": 900, "petite": 960}, "photos/transformation-08.webp": {"largeur": 1413, "hauteur": 1200, "petite": 960}, "photos/transformation-05.webp": {"largeur": 1443, "hauteur": 900, "petite": 960}, "photos/transformation-06.webp": {"largeur": 1444, "hauteur": 900, "petite": 960}, "photos/exterieur-02.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/exterieur-01.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/exterieur-03.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/exterieur-04.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/exterieur-05.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/exterieur-06.webp": {"largeur": 1421, "hauteur": 902, "petite": 960}, "photos/exterieur-07.webp": {"largeur": 1442, "hauteur": 900, "petite": 960}, "photos/exterieur-08.webp": {"largeur": 1445, "hauteur": 900, "petite": 960}, "photos/terrasse-04.webp": {"largeur": 1414, "hauteur": 1200, "petite": 960}, "photos/terrasse-07.webp": {"largeur": 900, "hauteur": 1036, "petite": 900}, "photos/terrasse-06.webp": {"largeur": 900, "hauteur": 1036, "petite": 900}, "photos/terrasse-05.webp": {"largeur": 900, "hauteur": 986, "petite": 900}, "photos/terrasse-08.webp": {"largeur": 900, "hauteur": 1037, "petite": 900}, "photos/terrasse-02.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/terrasse-01.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/terrasse-03.webp": {"largeur": 1600, "hauteur": 1000, "petite": 960}, "photos/direct-2592.webp": {"largeur": 900, "hauteur": 1036, "petite": 900}, "photos/sanitaire-04.webp": {"largeur": 900, "hauteur": 1036, "petite": 900}, "photos/sanitaire-05.webp": {"largeur": 1414, "hauteur": 1200, "petite": 960}, "photos/sanitaire-06.webp": {"largeur": 1415, "hauteur": 1200, "petite": 960}, "photos/sanitaire-07.webp": {"largeur": 900, "hauteur": 1036, "petite": 900}, "photos/sanitaire-08.webp": {"largeur": 900, "hauteur": 1036, "petite": 900}, "photos/garage-piscine-05.webp": {"largeur": 1444, "hauteur": 900, "petite": 960}, "photos/garage-piscine-06.webp": {"largeur": 1441, "hauteur": 900, "petite": 960}, "photos/garage-piscine-07.webp": {"largeur": 1444, "hauteur": 900, "petite": 960}, "photos/garage-piscine-08.webp": {"largeur": 1443, "hauteur": 900, "petite": 960}};

// Carnet de chantier : une planche par photo. `repere` nomme un élément visible ; `cadre` = [gauche, haut, largeur, hauteur]
// en % de la photo (jamais recadrée). La légende reprend le sujet de la photo, sans date ni fait non visible.
export interface Planche { n: number; src: string; legende: string; repere: string; cadre: [number, number, number, number] | number[] }
export interface Album { slug: string; nom: string; intro: string; planches: Planche[] }
export const albums: Album[] = [
  { slug: "neuf", nom: "Construction neuve", intro: "Façades en brique, échafaudages, arche coffrée et baie cintrée.", planches: [
    {"n": 1, "src": "photos/neuf-05.webp", "legende": "Maison en construction avec échafaudage", "repere": "Échafaudage", "cadre": [16, 31, 31, 49]},
    {"n": 2, "src": "photos/neuf-06.webp", "legende": "Pignons et échafaudage", "repere": "Pignon", "cadre": [63, 14, 20, 26]},
    {"n": 3, "src": "photos/neuf-03.webp", "legende": "Façade en brique avec porte d'entrée encadrée de pierre", "repere": "Porte encadrée de pierre", "cadre": [31, 35, 36, 52]},
    {"n": 4, "src": "photos/neuf-04.webp", "legende": "Coffrage et armature d'une grande arche", "repere": "Grande arche", "cadre": [4, 25, 86, 45]},
    {"n": 5, "src": "photos/neuf-01.webp", "legende": "Façade en brique avec grande baie cintrée", "repere": "Baie cintrée", "cadre": [40, 19, 45, 73]},
    {"n": 6, "src": "photos/neuf-08.webp", "legende": "Façade en brique, baie cintrée et menuiseries", "repere": "Baie cintrée", "cadre": [1, 17, 15, 72]},
    {"n": 7, "src": "photos/neuf-02.webp", "legende": "Pignon en brique avec porte de garage", "repere": "Porte de garage", "cadre": [29, 56, 52, 36]},
    {"n": 8, "src": "photos/neuf-07.webp", "legende": "Façade en brique, baies en retrait", "repere": "Baies en retrait", "cadre": [7, 49, 45, 30]},
  ] },
  { slug: "annexes", nom: "Annexes", intro: "Du gros œuvre au bardage.", planches: [
    {"n": 9, "src": "photos/annexe-07.webp", "legende": "Gros œuvre d'une annexe : blocs et structure métallique", "repere": "Blocs et structure métallique", "cadre": [5, 36, 48, 28]},
    {"n": 10, "src": "photos/annexe-06.webp", "legende": "Gros œuvre : ossature métallique et blocs, baie courbe", "repere": "Baie courbe", "cadre": [18, 25, 64, 45]},
    {"n": 11, "src": "photos/annexe-02.webp", "legende": "Annexe en brique foncée, gros œuvre, ouvertures sur jardin", "repere": "Ouvertures sur jardin", "cadre": [16, 38, 41, 30]},
    {"n": 12, "src": "photos/annexe-03.webp", "legende": "Annexe en brique foncée, volume d'angle", "repere": "Volume d’angle", "cadre": [47, 8, 49, 68]},
    {"n": 13, "src": "photos/annexe-04.webp", "legende": "Annexe en brique foncée vue du jardin", "repere": "Brique foncée", "cadre": [6, 9, 59, 58]},
    {"n": 14, "src": "photos/annexe-01.webp", "legende": "Annexe à toit plat, bardage bois et panneaux gris, menuiseries non posées", "repere": "Bardage bois", "cadre": [17, 25, 74, 23]},
    {"n": 15, "src": "photos/annexe-05.webp", "legende": "Annexe avec bardage bois, baies vitrées et terrasse en dalles claires", "repere": "Baies vitrées", "cadre": [31, 35, 32, 29]},
    {"n": 16, "src": "photos/annexe-08.webp", "legende": "Détail d'angle d'un bardage en bois", "repere": "Angle de bardage", "cadre": [27, 2, 42, 95]},
  ] },
  { slug: "transformations", nom: "Transformations", intro: "Bâtiments anciens, intérieurs en travaux et finitions.", planches: [
    {"n": 17, "src": "photos/transformation-01.webp", "legende": "Ancien bâtiment en pierre avant travaux", "repere": "Bâtiment en pierre", "cadre": [1.1, 20.8, 97.9, 69.4]},
    {"n": 18, "src": "photos/transformation-02.webp", "legende": "Bâtiment en cours d’isolation de façade, deux ouvriers", "repere": "Isolation de façade", "cadre": [12.4, 26.2, 76.6, 64]},
    {"n": 19, "src": "photos/transformation-03.webp", "legende": "Bâtiment en pierre rénové, pignon vitré", "repere": "Pignon vitré", "cadre": [1.1, 18.5, 97.9, 33.6]},
    {"n": 20, "src": "photos/transformation-04.webp", "legende": "Intérieur en transformation : étais et poutres métalliques", "repere": "Étais", "cadre": [26, 36.3, 65, 62.7]},
    {"n": 21, "src": "photos/transformation-07.webp", "legende": "Pièce sous toiture avec grande baie, finitions en cours", "repere": "Grande baie", "cadre": [10, 1, 46.5, 54]},
    {"n": 22, "src": "photos/transformation-08.webp", "legende": "Longère en brique, façade en rénovation", "repere": "Fenêtre ronde", "cadre": [17, 49, 11.3, 12]},
    {"n": 23, "src": "photos/transformation-05.webp", "legende": "Sol carrelé posé", "repere": "Sol carrelé", "cadre": [8.9, 47, 90.1, 48]},
    {"n": 24, "src": "photos/transformation-06.webp", "legende": "Pavage en pierre bleue", "repere": "Pavage en pierre bleue", "cadre": [22.2, 14, 68.7, 66]},
  ] },
  { slug: "abords", nom: "Abords et terrasses", intro: "Pavage, marches, murets et terrasses.", planches: [
    {"n": 25, "src": "photos/exterieur-02.webp", "legende": "Pavage en pierre bleue en cours", "repere": "Pavage en cours", "cadre": [5, 35, 58, 60]},
    {"n": 26, "src": "photos/exterieur-01.webp", "legende": "Abords côté rue : muret et pavage", "repere": "Muret", "cadre": [20, 18, 36, 52]},
    {"n": 27, "src": "photos/exterieur-03.webp", "legende": "Perron et marches en pierre bleue", "repere": "Marches en pierre bleue", "cadre": [11, 45, 72, 45]},
    {"n": 28, "src": "photos/exterieur-04.webp", "legende": "Marches d'entrée en pierre bleue", "repere": "Marches d’entrée", "cadre": [14, 49, 70, 30]},
    {"n": 29, "src": "photos/exterieur-05.webp", "legende": "Pavage en pierre bleue devant une façade", "repere": "Pavage en pierre bleue", "cadre": [5, 50, 82, 46]},
    {"n": 30, "src": "photos/exterieur-06.webp", "legende": "Cour avec bassins et terrasse en cours", "repere": "Bassins", "cadre": [24.8, 56.4, 74.2, 37.7]},
    {"n": 31, "src": "photos/exterieur-07.webp", "legende": "Annexe en brique claire en construction, échafaudage", "repere": "Échafaudage", "cadre": [22.2, 48, 44.4, 42]},
    {"n": 32, "src": "photos/exterieur-08.webp", "legende": "Volume neuf en brique claire et cour, un ouvrier", "repere": "Volume en brique claire", "cadre": [13.3, 9, 64.2, 66]},
    {"n": 33, "src": "photos/terrasse-04.webp", "legende": "Murets et abords en cours d'aménagement", "repere": "Murets", "cadre": [15.8, 30, 83.2, 55]},
    {"n": 34, "src": "photos/terrasse-07.webp", "legende": "Escalier et allée en pierre bleue avec bordures", "repere": "Escalier en pierre bleue", "cadre": [8, 27.8, 78, 53.3]},
    {"n": 35, "src": "photos/terrasse-06.webp", "legende": "Allée en pierre bleue le long d'une façade", "repere": "Allée en pierre bleue", "cadre": [8, 23.2, 75, 75.8]},
    {"n": 36, "src": "photos/terrasse-05.webp", "legende": "Allée latérale en pierre bleue", "repere": "Allée latérale", "cadre": [20, 19.5, 40, 79.5]},
    {"n": 37, "src": "photos/terrasse-08.webp", "legende": "Allée et marches avec caniveau", "repere": "Caniveau", "cadre": [33, 54.4, 28, 6.9]},
    {"n": 38, "src": "photos/terrasse-02.webp", "legende": "Terrasse dallée avec mur en gabions et claustra", "repere": "Mur en gabions", "cadre": [20, 21, 42, 26]},
    {"n": 39, "src": "photos/terrasse-01.webp", "legende": "Terrasse en bois composite et pelouse devant une maison", "repere": "Terrasse", "cadre": [1, 55, 90, 18]},
    {"n": 40, "src": "photos/terrasse-03.webp", "legende": "Terrasse dallée avec table et pergola", "repere": "Table et pergola", "cadre": [2, 8, 95, 70]},
  ] },
  { slug: "salle-de-bain", nom: "Salles de bain", intro: "Douches, baignoires et meubles sous pente.", planches: [
    {"n": 41, "src": "photos/direct-2592.webp", "legende": "Salle de bain : douche vitrée et meuble vasque foncé", "repere": "Douche vitrée", "cadre": [1, 4.6, 41, 71.8]},
    {"n": 42, "src": "photos/sanitaire-04.webp", "legende": "Douche en carrelage foncé et mosaïque", "repere": "Mosaïque", "cadre": [38, 10.4, 12, 76.4]},
    {"n": 43, "src": "photos/sanitaire-05.webp", "legende": "Baignoire sous pente, tablier foncé", "repere": "Baignoire sous pente", "cadre": [30.6, 45, 67.9, 40]},
    {"n": 44, "src": "photos/sanitaire-06.webp", "legende": "Salle de bain sous toiture avec meuble en bois", "repere": "Meuble en bois", "cadre": [52, 54, 21.5, 15]},
    {"n": 45, "src": "photos/sanitaire-07.webp", "legende": "Salle de bain sous pente", "repere": "Sous la pente", "cadre": [19, 26.6, 75, 60.2]},
    {"n": 46, "src": "photos/sanitaire-08.webp", "legende": "Meuble vasque en bois et douche", "repere": "Meuble vasque en bois", "cadre": [1, 75.3, 48, 23.7]},
  ] },
  { slug: "garage-piscine", nom: "Garage et piscine", intro: "Fouilles, dalle, murs en blocs et piscine.", planches: [
    {"n": 47, "src": "photos/garage-piscine-05.webp", "legende": "Terrassement et fouilles contre une maison", "repere": "Fouilles", "cadre": [1, 40, 96.5, 48]},
    {"n": 48, "src": "photos/garage-piscine-06.webp", "legende": "Dalle de béton coulée et évacuations", "repere": "Dalle de béton", "cadre": [3.3, 33, 95.7, 52]},
    {"n": 49, "src": "photos/garage-piscine-07.webp", "legende": "Mur en blocs en cours d'élévation", "repere": "Mur en blocs", "cadre": [24.4, 31, 64.3, 52]},
    {"n": 50, "src": "photos/garage-piscine-08.webp", "legende": "Piscine avec plage en dalles claires", "repere": "Piscine", "cadre": [29.9, 46, 53.2, 24]},
  ] },
];
// Accueil : planche de couverture puis une sélection par album (numéros de planche).
export const couverture = 1; // Revue de collection : neuf-04 ouvrait aussi d10 ; il reste maîtresse de l'album neuf.
export const selectionAccueil: Record<string, number[]> = {
  neuf: [4, 3, 7], annexes: [10, 14, 16], transformations: [18, 17, 19, 20], abords: [27, 30, 34, 38], 'salle-de-bain': [43, 41, 42], 'garage-piscine': [50, 47, 49],
};
export const planches = albums.flatMap((a) => a.planches.map((p) => ({ ...p, album: a })));
export const planche = (n: number) => planches.find((p) => p.n === n)!;
export const pl = (n: number) => `Pl. ${String(n).padStart(2, '0')}`;
export const etendue = (a: Album) => `${pl(a.planches[0].n)} à ${String(a.planches.at(-1)!.n).padStart(2, '0')}`;
