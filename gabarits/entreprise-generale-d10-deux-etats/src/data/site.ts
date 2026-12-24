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
      "photo": "photos/transformation-03-cadre.webp"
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
          "src": "photos/transformation-01-cadre.webp",
          "alt": "Ancien bâtiment en pierre avant travaux",
          "sujet": "Ancien bâtiment en pierre avant travaux",
          "avant": true
        },
        {
          "src": "photos/transformation-02-cadre.webp",
          "alt": "Même type de bâtiment en cours d’isolation de façade, deux ouvriers",
          "sujet": "Même type de bâtiment en cours d’isolation de façade, deux ouvriers",
          "avant": true
        },
        {
          "src": "photos/transformation-03-cadre.webp",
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
    "Qualité du travail",
    "Écoute",
    "Présence sur le terrain",
    "Transparence",
    "Passion du métier"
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
    "hauteur": 765
  },
  "photos/garage-piscine-06.webp": {
    "largeur": 1600,
    "hauteur": 765
  },
  "photos/garage-piscine-08.webp": {
    "largeur": 1600,
    "hauteur": 765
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
    "hauteur": 1020
  },
  "photos/sanitaire-05.webp": {
    "largeur": 1600,
    "hauteur": 1020
  },
  "photos/sanitaire-06.webp": {
    "largeur": 1600,
    "hauteur": 1020
  },
  "photos/sanitaire-08.webp": {
    "largeur": 900,
    "hauteur": 1020
  },
  "photos/transformation-01-cadre.webp": {
    "largeur": 668,
    "hauteur": 1040
  },
  "photos/transformation-02-cadre.webp": {
    "largeur": 1200,
    "hauteur": 671
  },
  "photos/transformation-03-cadre.webp": {
    "largeur": 668,
    "hauteur": 1040
  }
};

// Diptyques : deux photos d'un même album (realisations[].slug). Chaque état est nommé par ce que montre la photo
// (photos/index.json, champ sujet) ; jamais « livré ». Les paires restent à confirmer par le client.
// moyenne (jury 2, F2) : variante 640 px pour le téléphone (DPR 2 : 66vw de 390 px = 515 px), quand la petite fait 960.
export interface Etat { src: string; petite: string; petiteLargeur: number; moyenne?: string; legende: string; alt: string; position: string }
export interface Paire { slug: string; format: 'paysage' | 'portrait'; sens: 'direct' | 'inverse'; etats: [Etat, Etat] }
const etat = (nom: string, legende: string, alt: string, position = '50% 50%', petiteLargeur = 960): Etat =>
  ({ src: `photos/${nom}.webp`, petite: `photos/${nom}-s.webp`, petiteLargeur, moyenne: petiteLargeur === 960 ? `photos/${nom}-m.webp` : undefined, legende, alt, position });

export const paires: Paire[] = [
  // Sens inverse (jury 1, F3) : la photo nette (neuf-01) est la grande au premier écran ; neuf-04 est une image vidéo floue.
  { slug: 'maison-brique-baie-cintree', format: 'paysage', sens: 'inverse', etats: [
    etat('neuf-04', 'Coffrage de l\u2019arche', 'Chantier : coffrage et armature d\u2019une grande arche', '45% 40%'),
    etat('neuf-01', 'Façade et menuiseries posées', 'Façade en brique avec grande baie cintrée', '64% 50%'),
  ] },
  { slug: 'batiment-en-pierre', format: 'portrait', sens: 'inverse', etats: [
    etat('transformation-01-cadre', 'Avant travaux', 'Ancien bâtiment en pierre avant travaux', '50% 50%', 480),
    etat('transformation-03-cadre', 'Rénové', 'Bâtiment en pierre rénové, pignon vitré', '55% 50%', 480),
  ] },
  { slug: 'annexe-brique-foncee', format: 'paysage', sens: 'direct', etats: [
    etat('annexe-07', 'Blocs', 'Gros œuvre d\u2019une annexe : blocs et structure métallique', '68% 60%'),
    etat('annexe-02', 'Parement', 'Annexe en brique foncée, gros œuvre, ouvertures sur jardin', '45% 60%'),
  ] },
];
// Fiches sans paire à l'accueil (jury 2, F2) : chaque fiche s'ouvre aussi par un diptyque tiré de son album.
// Légendes tirées des sujets ; l'ordre suit le chantier quand l'album le montre, sinon l'ordre de l'album.
const pairesFiches: Paire[] = [
  { slug: 'garage-et-piscine', format: 'paysage', sens: 'direct', etats: [
    etat('garage-piscine-05', 'Terrassement et fouilles', 'Terrassement et fouilles contre une maison', '50% 60%'),
    etat('garage-piscine-08', 'Piscine et plage', 'Piscine avec plage en dalles claires', '55% 50%'),
  ] },
  { slug: 'abords-pierre-bleue', format: 'paysage', sens: 'inverse', etats: [
    etat('exterieur-05', 'Pavage devant la façade', 'Pavage en pierre bleue devant une façade', '50% 60%'),
    etat('exterieur-04', 'Marches d\u2019entrée', 'Marches d\u2019entrée en pierre bleue', '50% 55%'),
  ] },
  { slug: 'annexe-bois-terrasse', format: 'paysage', sens: 'direct', etats: [
    etat('annexe-01', 'Menuiseries non posées', 'Annexe à toit plat, bardage bois et panneaux gris, menuiseries non posées', '45% 55%'),
    etat('annexe-05', 'Baies et terrasse', 'Annexe avec bardage bois, baies vitrées et terrasse en dalles claires', '50% 55%'),
  ] },
  { slug: 'salle-de-bain-sous-toiture', format: 'paysage', sens: 'inverse', etats: [
    etat('sanitaire-05', 'Baignoire sous pente', 'Baignoire sous pente, tablier foncé', '50% 50%'),
    etat('sanitaire-06', 'Meuble en bois sous toiture', 'Salle de bain sous toiture avec meuble en bois', '45% 50%'),
  ] },
];
export const paireDe = (slug: string) => paires.find((p) => p.slug === slug);
// srcset et sizes d'un état, partagés par le diptyque et le préchargement de la photo LCP (Base.astro) :
// le <link rel=preload> porte le même imagesrcset / imagesizes, sinon le téléphone chargerait deux fois la photo.
export const srcsetEtat = (e: Etat, a: (c: string) => string) =>
  `${e.moyenne ? `${a(e.moyenne)} 640w, ` : ''}${a(e.petite)} ${e.petiteLargeur}w, ${a(e.src)} ${dimensions[e.src].largeur}w`;
export const sizesPaire = (p: Paire) => (p.format === 'paysage' ? '(min-width: 900px) 72vw, 66vw' : '(min-width: 900px) 44vw, 66vw');
export const grandeDe = (p: Paire) => p.etats[p.sens === 'inverse' ? 1 : 0];
export const paireFiche = (slug: string) => paireDe(slug) ?? pairesFiches.find((p) => p.slug === slug);
// Entreprise (jury 2, F2) : un diptyque de chantier, l'équipe au travail puis la dalle coulée (même album).
export const paireEquipe: Paire = { slug: 'garage-et-piscine', format: 'paysage', sens: 'direct', etats: [
  etat('garage-piscine-04', 'Deux ouvriers aux fondations', 'Deux ouvriers au travail sur les fondations', '50% 50%', 640),
  etat('garage-piscine-06', 'Dalle coulée', 'Dalle de béton coulée et évacuations', '50% 50%'),
] };
// Engagements (jury 2, F2 ; revue de collection, défaut commun 2) : titre et phrase de preuve repris mot pour mot du
// site actuel du client (« Nos engagements ») ; « Transparence du devis à la fin de chantier » était un titre tronqué.
export const lignesEngagements: Record<string, string> = {
  'Qualité du travail': 'Des finitions soignées et durables.',
  'Écoute': 'Comprendre vos besoins pour mieux les réaliser.',
  'Présence sur le terrain': 'Un suivi constant et rigoureux.',
  'Transparence': 'Des échanges clairs, du devis à la fin de chantier.',
  'Passion du métier': 'Car construire, c’est plus qu’un travail, c’est une vocation.',
};
// Services (jury 1, F2) : chaque service montre deux photos de son album en paire 9/3, côté large alterné.
// Légendes tirées des sujets (alt) ; aucune n'affirme « livré ».
export const pairesServices: Record<string, Paire> = Object.fromEntries(([
  ['construction-neuve', 'inverse', [
    etat('neuf-05', 'Échafaudage', 'Chantier : maison en construction avec échafaudage', '50% 50%'),
    etat('neuf-03', 'Façade en brique', 'Façade en brique avec porte d\u2019entrée encadrée de pierre', '50% 50%')]],
  ['renovation', 'direct', [
    etat('transformation-02-cadre', 'Isolation de façade', 'Bâtiment en cours d\u2019isolation de façade, deux ouvriers', '50% 50%'),
    etat('transformation-03-cadre', 'Rénové', 'Bâtiment en pierre rénové, pignon vitré', '55% 45%', 480)]],
  ['extensions', 'inverse', [
    etat('annexe-06', 'Ossature et blocs', 'Gros œuvre : ossature métallique et blocs, baie courbe', '60% 55%'),
    etat('annexe-04', 'Côté jardin', 'Annexe en brique foncée vue du jardin', '50% 55%')]],
  ['toiture-facade', 'direct', [
    etat('annexe-01', 'Menuiseries non posées', 'Annexe à toit plat, bardage bois et panneaux gris, menuiseries non posées', '50% 50%'),
    etat('annexe-05', 'Baies et terrasse', 'Annexe avec bardage bois, baies vitrées et terrasse en dalles claires', '50% 50%')]],
  ['interieur', 'inverse', [
    etat('sanitaire-04', 'Douche', 'Douche en carrelage foncé et mosaïque', '50% 50%', 480),
    etat('sanitaire-06', 'Salle de bain sous toiture', 'Salle de bain sous toiture avec meuble en bois', '50% 50%')]],
  ['exterieur', 'direct', [
    etat('exterieur-01', 'Muret et pavage', 'Abords côté rue : muret et pavage', '50% 55%'),
    etat('exterieur-03', 'Perron en pierre bleue', 'Perron et marches en pierre bleue', '50% 50%')]],
] as const).map(([id, sens, etats]) => [id, { slug: id, format: 'paysage', sens, etats: [...etats] as [Etat, Etat] } as Paire]));
export const mentionPaire = 'Paire à confirmer par le client.';
export const typesTravaux: Record<string, string> = { renovation: 'Rénovation', extension: 'Extension', neuf: 'Construction neuve', energetique: 'Énergie', interieur: 'Intérieur' };
