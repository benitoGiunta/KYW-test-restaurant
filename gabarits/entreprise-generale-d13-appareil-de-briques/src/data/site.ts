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
  engagements: { titre: string; texte: string }[]; // titre et phrase de preuve du site du client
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
 "photos/neuf-08.webp": {
  "largeur": 1600,
  "hauteur": 1200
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
 "photos/transformation-01.webp": {
  "largeur": 679,
  "hauteur": 1045
 },
 "photos/transformation-02.webp": {
  "largeur": 1600,
  "hauteur": 898
 },
 "photos/transformation-03.webp": {
  "largeur": 679,
  "hauteur": 1045
 }
};

// ---------------------------------------------------------------------------
// Le mur : contenu propre à ce gabarit. Pour un autre client : remplacer les photos,
// leurs légendes, leurs points focaux, les matières et la composition des murs.
// ---------------------------------------------------------------------------

export interface PhotoMur { legende: string; focal: string; matieres: MatiereId[] }
export type MatiereId = 'brique' | 'pierre-bleue' | 'bois' | 'pierre';

const p = (legende: string, focal = '50% 50%', ...matieres: MatiereId[]): PhotoMur => ({ legende, focal, matieres });

/** Légende courte (sujet de la photo), point focal (object-position) et matières visibles. */
export const photosMur: Record<string, PhotoMur> = {
  'photos/neuf-01.webp': p('Façade à baie cintrée', '50% 55%', 'brique'),
  'photos/neuf-02.webp': p('Pignon et porte de garage', '50% 50%', 'brique'),
  'photos/neuf-03.webp': p('Porte encadrée de pierre', '50% 55%', 'brique'),
  'photos/neuf-04.webp': p('Arche coffrée et armée', '50% 45%'),
  'photos/neuf-05.webp': p('Maison sous échafaudage', '50% 55%', 'brique'),
  'photos/neuf-07.webp': p('Baies en retrait', '40% 50%', 'brique'),
  'photos/annexe-01.webp': p('Annexe bardée de bois', '50% 48%', 'bois'),
  'photos/annexe-02.webp': p('Annexe en brique foncée', '50% 55%', 'brique'),
  'photos/annexe-03.webp': p('Volume d’angle en brique', '50% 55%', 'brique'),
  'photos/annexe-04.webp': p('Annexe vue du jardin', '40% 45%', 'brique'),
  'photos/annexe-05.webp': p('Bardage bois et terrasse', '55% 50%', 'bois'),
  'photos/annexe-06.webp': p('Ossature métallique', '50% 50%'),
  'photos/annexe-07.webp': p('Blocs et acier', '60% 50%'),
  'photos/annexe-08.webp': p('Angle de bardage bois', '45% 40%', 'bois'),
  'photos/exterieur-01.webp': p('Muret et pavage', '45% 60%', 'pierre-bleue'),
  'photos/exterieur-03.webp': p('Perron en pierre bleue', '50% 55%', 'pierre-bleue'),
  'photos/exterieur-04.webp': p('Marches en pierre bleue', '50% 60%', 'pierre-bleue'),
  'photos/exterieur-05.webp': p('Pavage devant la façade', '50% 70%', 'pierre-bleue'),
  'photos/sanitaire-05.webp': p('Baignoire sous pente', '55% 62%'),
  'photos/sanitaire-06.webp': p('Salle de bain sous toiture', '55% 45%'),
  'photos/garage-piscine-04.webp': p('Fondations en cours', '55% 55%'),
  'photos/garage-piscine-05.webp': p('Fouilles contre la maison', '50% 55%'),
  'photos/garage-piscine-06.webp': p('Dalle coulée', '45% 60%'),
  'photos/garage-piscine-08.webp': p('Piscine et plage dallée', '40% 65%'),
  'photos/transformation-02.webp': p('Isolation d’un bâti ancien', '45% 55%', 'pierre'),
};

export interface Usage { titre: string; texte: string; chantier: string }
export interface Matiere { id: MatiereId; nom: string; photo: string; focal: string; alt: string; texte: string; services: string[]; chantiers: string[]; usages: Usage[] }

/** Matières photographiées et citées dans les services. `services` : ids ; `chantiers` : slugs. */
export const matieres: Matiere[] = [
  { id: 'brique', nom: 'Brique', photo: 'photos/neuf-08.webp', focal: '72% 30%', alt: 'Parement en brique rouge nuancée', texte: 'Maçonnerie en blocs et en briques.', services: ['construction-neuve'], chantiers: ['maison-brique-baie-cintree', 'annexe-brique-foncee'], usages: [{ titre: 'Parement de façade', texte: 'Façades en brique nuancée : baies en retrait, porte encadrée de pierre, pignon du garage.', chantier: 'maison-brique-baie-cintree' }, { titre: 'Arche coffrée', texte: 'Coffrage et armature d’une grande arche, puis la baie cintrée montée en brique.', chantier: 'maison-brique-baie-cintree' }, { titre: 'Brique foncée sur blocs et acier', texte: 'Annexe montée en blocs sur ossature métallique, parement en brique foncée, volume d’angle.', chantier: 'annexe-brique-foncee' }] },
  { id: 'pierre-bleue', nom: 'Pierre bleue', photo: 'photos/exterieur-04.webp', focal: '50% 70%', alt: 'Marches et dalles en pierre bleue', texte: 'Maçonnerie en pierre bleue, pavages et marches.', services: ['construction-neuve', 'exterieur'], chantiers: ['abords-pierre-bleue'], usages: [{ titre: 'Marches et perron', texte: 'Marches d’entrée et perron en pierre bleue.', chantier: 'abords-pierre-bleue' }, { titre: 'Pavage devant la façade', texte: 'Pavage en pierre bleue posé au pied d’une façade.', chantier: 'abords-pierre-bleue' }, { titre: 'Muret côté rue', texte: 'Abords côté rue : muret et pavage.', chantier: 'abords-pierre-bleue' }] },
  { id: 'bois', nom: 'Bois', photo: 'photos/annexe-08.webp', focal: '50% 50%', alt: 'Bardage en bois vu à l’angle', texte: 'Ossature bois, bardage et terrasses.', services: ['construction-neuve', 'toiture-facade', 'exterieur'], chantiers: ['annexe-bois-terrasse'], usages: [{ titre: 'Bardage d’annexe', texte: 'Annexe à toit plat bardée de bois, angle de bardage soigné, baies vitrées sur la terrasse.', chantier: 'annexe-bois-terrasse' }, { titre: 'Meuble vasque en bois', texte: 'Salle de bain sous toiture : meuble vasque en bois et douche.', chantier: 'salle-de-bain-sous-toiture' }] },
  { id: 'pierre', nom: 'Pierre', photo: 'photos/transformation-03.webp', focal: '85% 66%', alt: 'Façade en moellons de pierre', texte: 'Maçonnerie en pierre et bâtiments anciens.', services: ['construction-neuve', 'renovation'], chantiers: ['batiment-en-pierre'], usages: [{ titre: 'Transformation d’un bâti en pierre', texte: 'Ancien bâtiment en moellons transformé : façade isolée, pignon vitré.', chantier: 'batiment-en-pierre' }, { titre: 'Isolation d’un mur ancien', texte: 'Isolation de façade posée sur un bâti en pierre, avant la finition.', chantier: 'batiment-en-pierre' }] },
];

export const libellesType: Record<string, string> = { neuf: 'Construction neuve', extension: 'Extension', renovation: 'Rénovation', interieur: 'Intérieur' };

export type Couleur = 'brune' | 'rouge' | 'bleue' | 'lin' | 'encre';
export type Brique =
  | { genre: 'photo'; photo: string; double?: boolean; haute?: boolean; doubleM?: boolean; lien?: boolean; focal?: string; legende?: string }
  | { genre: 'mot'; mot: string; sous?: string; couleur: Couleur; href: string; double?: boolean }
  | { genre: 'nom'; double: true; haute?: boolean }
  | { genre: 'devis'; double?: boolean }
  | { genre: 'tel' }
  // Brique maîtresse (révision finale) : un rang entier en double hauteur, la grande typographie du mur (et une photo).
  | { genre: 'maitresse'; grand: string; titre?: string; niveau?: 'h1' | 'h2' | 'h3'; texte?: string; lien?: string; href?: string; tel?: boolean; couleur: Couleur; photo?: string; focal?: string }
  // Carte de texte posée dans le mur (titre de section, service, garantie) : mêmes joints que les photos.
  | { genre: 'carte'; titre: string; texte?: string; lien?: string; couleur: Couleur; href?: string; double?: boolean; doubleM?: boolean; niveau?: 'h1' | 'h2' | 'h3'; exemple?: string; donnees?: string; haute?: boolean }
  | { genre: 'matiere'; id: MatiereId };

/** Le mur d'accueil, lu de haut en bas : quatre rangs (4, 3, 4, 3 briques en bureau), deux boutisses doubles
 *  (devis, photo maîtresse) en plus du nom pour varier l'échelle. */
export const murAccueil: Brique[] = [
  // Révision finale : le nom est la brique maîtresse (double longueur, double hauteur) ; le rang du dessous
  // s'appuie contre elle (demi-brique, brique, demi-brique). Façade neuf-03 : neuf-01 et neuf-04 ouvrent déjà d'autres gabarits.
  { genre: 'nom', double: true, haute: true },
  { genre: 'photo', photo: 'photos/neuf-03.webp' },
  { genre: 'photo', photo: 'photos/exterieur-04.webp' },

  { genre: 'mot', mot: 'Brique', sous: 'Voir les matières', couleur: 'brune', href: '/matieres/#brique' },

  { genre: 'devis', double: true },
  { genre: 'photo', photo: 'photos/exterieur-03.webp' },
  { genre: 'tel' },

  { genre: 'photo', photo: 'photos/annexe-05.webp', double: true },
  { genre: 'mot', mot: 'Pierre bleue', sous: 'Voir les matières', couleur: 'bleue', href: '/matieres/#pierre-bleue' },
];

/** Textures des demi-briques d'about et des briques de remplissage : gros plans de matière (photos du client). */
export const textures = [
  { photo: 'photos/m/neuf-08.webp', pos: '72% 30%' },
  { photo: 'photos/m/exterieur-04.webp', pos: '50% 72%' },
  { photo: 'photos/m/annexe-08.webp', pos: '50% 50%' },
  { photo: 'photos/m/transformation-03.webp', pos: '70% 92%' },
];

/** Données de fiche non prouvées par le dossier : affichées avec la marque « exemple ». */
export const fichesExemple: Record<string, { commune: string; annee: number; surface: string; duree: string }> = {
  'annexe-bois-terrasse': { commune: 'Malonne', annee: 2022, surface: '28 m²', duree: '2 mois' },
  'annexe-brique-foncee': { commune: 'Floreffe', annee: 2021, surface: '35 m²', duree: '3 mois' },
  'maison-brique-baie-cintree': { commune: 'Profondeville', annee: 2020, surface: '180 m²', duree: '10 mois' },
  'batiment-en-pierre': { commune: 'Fosses-la-Ville', annee: 2019, surface: '140 m²', duree: '8 mois' },
  'abords-pierre-bleue': { commune: 'Namur', annee: 2023, surface: '60 m²', duree: '3 semaines' },
  'salle-de-bain-sous-toiture': { commune: 'Malonne', annee: 2023, surface: '9 m²', duree: '1 mois' },
  'garage-et-piscine': { commune: 'Floreffe', annee: 2022, surface: '70 m²', duree: '4 mois' },
};

/** Accroche sous le nom (brique-titre). */
export const accroche = 'Construction, rénovation et extension à Malonne';

export const libellesChamps: Record<string, string> = { type_travaux: 'Type de travaux', commune: 'Commune', surface: 'Surface en m²', budget: 'Budget envisagé', echeance: 'Échéance souhaitée', message: 'Votre projet', pieces_jointes: 'Photos ou plans' };

/** Révision 2 : chaque photo de mur mène à la fiche du chantier où elle figure. */
export const versFiche = (photo: string) => { const r = site.realisations.find((x) => x.photos.some((p) => p.src === photo)); return r ? `/realisations/${r.slug}/` : '/realisations/'; };

/** Services en deux à quatre groupes courts, casse homogène (le détail reste dans `inclus`). */
export const servicesCourts: Record<string, string> = {
  'construction-neuve': 'Terrassement, égouttage et dalle. Maçonnerie en blocs, brique et pierre. Ossature bois.',
  renovation: 'Granges et bâtiments anciens. Ouverture de baies. Transformations.',
  extensions: 'Annexes et garages.',
  'toiture-facade': 'Toiture plate en EPDM. Isolation. Bardage bois ou Eternit.',
  interieur: 'Carrelage et salles de bain. Cloisons, plafonds et isolation. Greniers et escaliers en béton.',
  exterieur: 'Pavage, dallage et terrasses. Murets et gabions. Abords de piscine et carports.',
};

/** Méthode complète, durées typiques : étapes et durées d'exemple, marquées à l'écran (sauf texte prouvé). */
export const methodeMur: { titre: string; texte: string; duree: string; prouve: boolean }[] = [
  { titre: 'Visite', texte: 'Visite sur place et écoute du projet.', duree: 'sous 2 semaines', prouve: false },
  { titre: 'Devis', texte: 'Devis gratuit, clair et détaillé.', duree: '1 à 3 semaines', prouve: true },
  { titre: 'Permis et aides', texte: 'Permis d’urbanisme si nécessaire, TVA réduite et primes à vérifier.', duree: '2 à 4 mois', prouve: false },
  { titre: 'Préparation', texte: 'Planning, commandes et démarches préalables.', duree: '2 à 6 semaines', prouve: false },
  { titre: 'Chantier', texte: 'Présence quotidienne du patron, travail contrôlé étape après étape.', duree: '1 à 10 mois', prouve: true },
  { titre: 'Réception provisoire', texte: 'Visite de fin de chantier, remarques notées et levées.', duree: 'fin de chantier', prouve: false },
  { titre: 'Réception définitive', texte: 'Dernière visite, un an après la réception provisoire.', duree: '+ 1 an', prouve: false },
];

/** Compléments de fiche non prouvés par le dossier : affichés avec la marque « exemple ». */
export const fichesPlus: Record<string, { contrainte: string; architecte: string; budget: string }> = {
  'annexe-bois-terrasse': { contrainte: 'Raccord au pignon existant sans reprise de la toiture.', architecte: 'Sans architecte (moins de 40 m²)', budget: '40 à 60 000 €' },
  'annexe-brique-foncee': { contrainte: 'Brique choisie pour s’accorder au parement de la maison.', architecte: 'Bureau d’architecture local', budget: '60 à 90 000 €' },
  'maison-brique-baie-cintree': { contrainte: 'Arche de la baie coffrée et armée sur place.', architecte: 'Architecte du maître d’ouvrage', budget: '350 à 450 000 €' },
  'batiment-en-pierre': { contrainte: 'Moellons d’origine conservés, ouvertures reprises une à une.', architecte: 'Architecte du maître d’ouvrage', budget: '200 à 280 000 €' },
  'abords-pierre-bleue': { contrainte: 'Marches posées sur un terrain en pente.', architecte: 'Sans architecte', budget: '25 à 40 000 €' },
  'salle-de-bain-sous-toiture': { contrainte: 'Douche à l’italienne sous un rampant bas.', architecte: 'Sans architecte', budget: '15 à 25 000 €' },
  'garage-et-piscine': { contrainte: 'Garage et abords de piscine livrés dans le même chantier.', architecte: 'Architecte du maître d’ouvrage', budget: '120 à 160 000 €' },
};

/** Gros plans des demi-briques : toutes les photos du mur, en rotation (plus de quatre textures répétées). */
export const texturesTout = Object.entries(photosMur).map(([photo, x]) => ({ photo: photo.replace('photos/', 'photos/m/'), pos: x.focal }));
