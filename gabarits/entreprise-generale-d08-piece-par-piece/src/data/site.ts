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
      "photo": "photos/sanitaire-05.webp"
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
        },
        {
          "src": "photos/neuf-08.webp",
          "alt": "Façade en brique avec grande baie cintrée et menuiseries, sol extérieur encore à aménager",
          "sujet": "Façade en brique, baie cintrée et menuiseries",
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
        },
        {
          "src": "photos/sanitaire-06.webp",
          "alt": "Salle de bain sous toiture avec meuble en bois",
          "sujet": "Salle de bain sous toiture avec meuble en bois",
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
    },
    {
      "slug": "piece-sous-toiture-grande-baie",
      "titre": "Pièce sous toiture à grande baie",
      "type": "interieur",
      "commune": null,
      "annee": null,
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Grande baie coulissante sous la pente, parquet posé, finitions en cours.",
      "photos": [
        {
          "src": "photos/transformation-07.webp",
          "alt": "Pièce sous toiture avec une grande baie coulissante ouverte sur le jardin, parquet posé, finitions en cours",
          "sujet": "Pièce sous toiture avec grande baie, finitions en cours",
          "avant": false
        }
      ],
      "illustratif": true
    },
    {
      "slug": "terrasse-dallee-pergola",
      "titre": "Terrasse dallée et pergola",
      "type": "renovation",
      "commune": null,
      "annee": null,
      "surface_m2": null,
      "duree_mois": null,
      "budget_fourchette": null,
      "architecte": null,
      "contrainte": null,
      "texte": "Terrasse dallée en prolongement de la maison, claustra et pergola en fond de jardin.",
      "photos": [
        {
          "src": "photos/terrasse-03.webp",
          "alt": "Terrasse dallée avec une longue table en bois et une pergola au fond",
          "sujet": "Terrasse dallée avec table et pergola",
          "avant": false
        }
      ],
      "illustratif": true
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
    "Des échanges clairs, du devis à la fin de chantier",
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
  "photos/transformation-07.webp": {"largeur":1600,"hauteur":976},
  "photos/neuf-08.webp": {"largeur":1600,"hauteur":1200},
  "photos/terrasse-03.webp": {"largeur":1600,"hauteur":1000},
  "photos/annexe-01.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-02.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-03.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-04.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-05.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-06.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-07.webp": {"largeur":1280,"hauteur":800},
  "photos/annexe-08.webp": {"largeur":1280,"hauteur":800},
  "photos/exterieur-01.webp": {"largeur":1280,"hauteur":800},
  "photos/exterieur-03.webp": {"largeur":1280,"hauteur":800},
  "photos/exterieur-04.webp": {"largeur":1280,"hauteur":800},
  "photos/exterieur-05.webp": {"largeur":1600,"hauteur":1000},
  "photos/garage-piscine-04.webp": {"largeur":800,"hauteur":450},
  "photos/garage-piscine-05.webp": {"largeur":1600,"hauteur":976},
  "photos/garage-piscine-06.webp": {"largeur":1600,"hauteur":977},
  "photos/garage-piscine-08.webp": {"largeur":1600,"hauteur":976},
  "photos/neuf-01.webp": {"largeur":1280,"hauteur":960},
  "photos/neuf-02.webp": {"largeur":1280,"hauteur":960},
  "photos/neuf-03.webp": {"largeur":1280,"hauteur":960},
  "photos/neuf-04.webp": {"largeur":1280,"hauteur":960},
  "photos/neuf-05.webp": {"largeur":1280,"hauteur":960},
  "photos/neuf-07.webp": {"largeur":1280,"hauteur":960},
  "photos/sanitaire-04.webp": {"largeur":900,"hauteur":1020},
  "photos/sanitaire-05.webp": {"largeur":1280,"hauteur":816},
  "photos/sanitaire-06.webp": {"largeur":1600,"hauteur":1020},
  "photos/sanitaire-08.webp": {"largeur":900,"hauteur":1020},
  "photos/transformation-01.webp": {"largeur":671,"hauteur":1057},
  "photos/transformation-02.webp": {"largeur":1600,"hauteur":860},
  "photos/transformation-03.webp": {"largeur":671,"hauteur":1056}
};

/* ─── Gabarit « Pièces et abords » (d08) ─── */

/** Une partie de maison de l'enfilade. `services` (ids) est déduit des photos : exemple à confirmer par le client. */
export interface Partie {
  id: string; titre: string; court: string; photo: string; alt: string; realisation: string;
  services: string[]; finitions: boolean; placeholder: true;
}
export const parties: Partie[] = [
  { id: 'salle-de-bain', titre: 'La salle de bain sous toiture', court: 'Salle de bain', photo: 'photos/sanitaire-05.webp', alt: 'Salle de bain sous toiture : baignoire au tablier foncé sous la pente, finitions en cours', realisation: 'salle-de-bain-sous-toiture', services: ['interieur', 'toiture-facade'], finitions: true, placeholder: true },
  { id: 'piece-sous-toiture', titre: 'La pièce à grande baie', court: 'Pièce sous toiture', photo: 'photos/transformation-07.webp', alt: 'Pièce sous toiture avec une grande baie coulissante ouverte sur le jardin, finitions en cours', realisation: 'piece-sous-toiture-grande-baie', services: ['renovation', 'interieur', 'toiture-facade'], finitions: true, placeholder: true },
  { id: 'facade', titre: 'La façade à baie cintrée', court: 'Façade', photo: 'photos/neuf-08.webp', alt: 'Façade en brique rouge avec une grande baie cintrée et de grandes menuiseries', realisation: 'maison-brique-baie-cintree', services: ['construction-neuve'], finitions: true, placeholder: true },
  { id: 'terrasse', titre: 'La terrasse', court: 'Terrasse', photo: 'photos/terrasse-03.webp', alt: 'Terrasse dallée avec une longue table en bois et une pergola au fond du jardin', realisation: 'terrasse-dallee-pergola', services: ['exterieur'], finitions: false, placeholder: true },
  { id: 'abords', titre: 'Les abords en pierre bleue', court: 'Abords', photo: 'photos/exterieur-05.webp', alt: 'Pavage en pierre bleue au pied d\'une façade en brique et en bardage sombre', realisation: 'abords-pierre-bleue', services: ['exterieur', 'toiture-facade'], finitions: false, placeholder: true },
];

export const textes = {
  heroTitre: ['Dedans, dehors :', 'un seul entrepreneur'],
  heroChapo: 'Eric Depasse, entreprise générale à Malonne\u00a0: construction neuve, rénovation, extensions et abords.',
  enfiladeTitre: 'Cinq parties, plusieurs chantiers',
  enfiladeIntro: 'Sur chacune, les services qu’elle a demandés s’allument.',
  noteServices: 'Exemple : services associés d’après les photos.',
  finitions: 'Finitions en cours',
  panneauTitre: 'Et chez vous, quelles parties ?',
  panneauChapo: 'Cochez ce qui est à faire : la demande de devis part préremplie.',
  interlocuteurTitre: 'Le patron coordonne. Il est sur le chantier chaque jour.',
  interlocuteurTexte: 'Vous parlez à Eric Depasse, du devis à la fin des travaux. Il fait le lien entre les métiers, dedans comme dehors.',
  equipeLigne: 'Une équipe de 4 : le fondateur, deux ouvriers qualifiés et un apprenti.',
  equipeCellules: [
    { n: '1', nom: 'Eric Depasse', role: 'Fondateur, bachelier en construction, présent sur chantier' },
    { n: '2', nom: 'Ouvriers qualifiés', role: '' },
    { n: '1', nom: 'Apprenti', role: '' },
  ],
  coordonneTitre: 'Ce qu’il coordonne',
  coordonneParties: 'Dedans comme dehors : les cinq parties de l’enfilade',
  chantiersTitre: 'Les chantiers d’où viennent ces parties',
  devisTitre: 'Demander un devis',
  devisPartiesTitre: 'Vos parties, ses services',
  devisPartiesTexte: 'Cochez les parties de votre maison : les services qu’elles demandent s’allument, et la demande les reprend.',
  devisChapo: 'Devis gratuit. Votre messagerie s’ouvre avec la demande préremplie ; vous pouvez y joindre des photos.',
  typesTravaux: ['Construction neuve', 'Rénovation', 'Extension ou annexe', 'Toiture, isolation ou façade', 'Aménagement intérieur', 'Aménagement extérieur'],
  descriptifExemple: 'Titre et descriptif d’exemple',
  introServices: 'Six services, un seul interlocuteur',
  horsEnfilade: 'Voir les chantiers',
  e404Titre: 'Cette pièce n’existe pas',
  e404Texte: 'Vous êtes au bout de l’enfilade. La page demandée n’existe pas ou a changé de nom.',
};

export const serviceParId = (id: string) => site.services.find((s) => s.id === id)!;
export const realisationParSlug = (slug: string) => site.realisations.find((r) => r.slug === slug)!;

/** Largeurs des variantes générées (`<nom>-<largeur>.webp`) pour chaque photo, servies en srcset. */
export const variantes: Record<string, number[]> = {"photos/annexe-01.webp":[480,960],"photos/annexe-02.webp":[480,960],"photos/annexe-03.webp":[480,960],"photos/annexe-04.webp":[480,960],"photos/annexe-05.webp":[480,960],"photos/annexe-06.webp":[480,960],"photos/annexe-07.webp":[480,960],"photos/annexe-08.webp":[480,960],"photos/exterieur-01.webp":[480,960],"photos/exterieur-03.webp":[480,960],"photos/exterieur-04.webp":[480,960],"photos/exterieur-05.webp":[480,960,1280],"photos/garage-piscine-04.webp":[480],"photos/garage-piscine-05.webp":[480,960,1280],"photos/garage-piscine-06.webp":[480,960,1280],"photos/garage-piscine-08.webp":[480,960,1280],"photos/neuf-01.webp":[480,960],"photos/neuf-02.webp":[480,960],"photos/neuf-03.webp":[480,960],"photos/neuf-04.webp":[480,960],"photos/neuf-05.webp":[480,960],"photos/neuf-07.webp":[480,960],"photos/neuf-08.webp":[480,960,1280],"photos/sanitaire-04.webp":[480],"photos/sanitaire-05.webp":[480,960],"photos/sanitaire-06.webp":[480,960,1280],"photos/sanitaire-08.webp":[480],"photos/terrasse-03.webp":[480,960,1280],"photos/transformation-01.webp":[480],"photos/transformation-02.webp":[480,960,1280],"photos/transformation-03.webp":[480],"photos/transformation-07.webp":[480,960,1280]};

/** Services allumés pour un chantier (réalisations) : le service de son type, ceux de sa partie d'enfilade, et deux
 *  ajouts lus sur les photos (terrasse de l'annexe, piscine). Exemple à confirmer par le client, comme les parties. */
const serviceDuType: Record<Realisation['type'], string> = { neuf: 'construction-neuve', renovation: 'renovation', extension: 'extensions', energetique: 'toiture-facade', interieur: 'interieur' };
const servicesEnPlus: Record<string, string[]> = { 'annexe-bois-terrasse': ['exterieur'], 'garage-et-piscine': ['exterieur'] };
export const servicesDuChantier = (r: Realisation): string[] => {
  const ids = new Set([serviceDuType[r.type], ...parties.filter((p) => p.realisation === r.slug).flatMap((p) => p.services), ...(servicesEnPlus[r.slug] ?? [])]);
  return site.services.map((s) => s.id).filter((id) => ids.has(id));
};
/** Libellé du lien de devis d'un chantier, selon son type (évite la même phrase neuf fois). */
export const devisExterieur = 'Un devis pour une terrasse ou des abords';
export const devisDuType: Record<Realisation['type'], string> = { neuf: 'Un devis pour une construction neuve', renovation: 'Un devis pour une rénovation', extension: 'Un devis pour une annexe ou une extension', energetique: 'Un devis pour une toiture ou une façade', interieur: 'Un devis pour un aménagement intérieur' };
