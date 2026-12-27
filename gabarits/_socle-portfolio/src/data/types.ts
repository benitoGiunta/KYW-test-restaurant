// Modèle de données générique du portfolio (indépendant du métier).
// Règle unique : un champ inconnu vaut `null` (jamais une chaîne vide, jamais « à confirmer », jamais un tableau vide).
// Les composants testent `null` et disparaissent ou se recomposent ; aucun ne dessine de substitut.
import type { Semaine, Exception } from '../lib/horaires';

export type CodeM = 'M0' | 'M1' | 'M2' | 'M3';

export interface Adresse { rue: string | null; cp: string | null; commune: string | null }
export interface Lien { nom: string; url: string }

export interface Entreprise {
  nom: string; // seul champ obligatoire
  /** Type schema.org du JSON-LD : GeneralContractor, Electrician, Attorney, LegalService, Restaurant, ProfessionalService… */
  schemaType: string;
  metier: string | null; // « entreprise générale », « électricien » : sert au title et aux descriptions
  forme: string | null;
  bce: string | null;
  tva: string | null;
  fondee: number | null;
  slogan: string | null;
  presentation: string | null;
  adresse: Adresse | null;
  telephone: string | null;
  email: string | null;
  whatsapp: string | null;
  responsable: string | null;
  reseaux: Lien[] | null;
  prix: string | null; // priceRange schema.org (« €€ », « 60–90 € HTVA de l'heure »)
}

export interface Zone { communes: string[] | null; rayon_km: number | null; siege: { lat: number; lng: number } | null; note: string | null }

export interface Horaires {
  /** Semaine structurée : permet le statut d'ouverture. null si les horaires publiés ne sont pas lisibles. */
  semaine: Semaine | null;
  /** Lignes telles que publiées, pour l'affichage quand `semaine` est null. */
  lignes: { jours: string; heures: string }[] | null;
  exceptions: Exception[] | null;
  /** null : les données ne disent rien des jours fériés (aucune conclusion sur l'ouverture). */
  fermeJoursFeries: boolean | null;
  mention: string | null; // « sur rendez-vous en dehors de ces heures »
}

export interface Service {
  id: string; nom: string;
  /** Forme courte constante du nom (v5, H04/H08) : `nom_court` ou `libelle_court` des données, sinon le nom. Sert aux
   *  filtres, onglets et rappels ; jamais une forme inventée. */
  court: string;
  resume: string | null; inclus: string[] | null; segment: string | null;
  photo: string | null; prix: string | null; delai: string | null;
  /** Déroulé PROPRE au service (v4, G04) : `services[].etapes` ou `services[].deroule` des données. Jamais la méthode
   *  générale de l'entreprise recopiée : sans étapes propres, la page service n'a pas de déroulé. */
  etapes: Etape[] | null;
}

export interface Caracteristique { libelle: string; valeur: string }
export interface Realisation {
  slug: string; titre: string; commune: string | null; annee: number | null; type: string | null; texte: string | null;
  photos: string[] | null; caracteristiques: Caracteristique[] | null;
  /** Service principal (v4) : `service` des données, sinon le service que ses photos citent le plus. */
  service: string | null;
  /** Vrai si la fiche vient d'exemples.json (texte générique du métier). Jamais rendu comme badge (G02). */
  illustratif: boolean;
}

export interface Personne { nom: string; role: string | null; detail: string | null; photo: string | null; email: string | null }
export interface Avis { texte: string; auteur: string | null; source: string | null; date: string | null; note: number | null }
export interface NoteGlobale { note: number; nombre: number | null; source: string | null }
export interface QR { q: string; r: string }
export interface Forfait { nom: string; a_partir_de: string | null; inclus: string[] | null; exclus: string[] | null }
export interface Certification { nom: string; detail: string | null; preuve: string | null; lien: string | null }
export interface Etape { titre: string; texte: string | null; duree: string | null }
export interface Engagement { titre: string; texte: string | null }
export interface Aide { nom: string; texte: string | null; lien: string | null }

export type TypeChamp = 'texte' | 'email' | 'tel' | 'commune' | 'nombre' | 'date' | 'select' | 'radio' | 'cases' | 'message';
export interface Champ {
  nom: string; // attribut name
  libelle: string;
  type: TypeChamp;
  obligatoire: boolean;
  options?: string[] | null; // select, radio, cases (au moins 2 pour radio)
  aide?: string | null;
  autocomplete?: string | null;
  min?: number | null; max?: number | null;
}
export interface Parcours {
  code: string; // V1…V7 de la fiche métier
  essentiel: boolean;
  libelle_court: string | null; // « Demander un devis »
  formulaire: Champ[] | null;
}

/** Une photo d'actifs.json (étape 01c). `fichier` = chemin relatif à src/ (« photos/x.webp »). */
export interface Actif {
  fichier: string; sujet: string | null; chantier: string | null; services: string[] | null;
  phase: 'fini' | 'en_cours' | null; cadre: 'ok' | 'a_recadrer' | 'exclure_grand_format' | null;
  largeur_source: number | null; largeur_max: number | null; visage: boolean | null; droits: string | null;
  /** v4 : gardés par le chargeur (les gabarits v3 devaient relire actifs.json brut). */
  hauteur_source: number | null; nettete: number | 'floue' | null; // score de netteté (sharp) ou « floue » (01c)
}

export interface Site {
  entreprise: Entreprise;
  zone: Zone | null;
  horaires: Horaires | null;
  services: Service[] | null;
  realisations: Realisation[] | null;
  equipe: Personne[] | null;
  avis: Avis[] | null;
  note: NoteGlobale | null;
  faq: QR[] | null;
  forfaits: Forfait[] | null;
  certifications: Certification[] | null;
  methode: Etape[] | null;
  engagements: Engagement[] | null;
  aides: Aide[] | null;
  parcours: Parcours[] | null;
  /** Photos connues, par chemin (« photos/x.webp »). */
  actifs: Record<string, Actif>;
  /** Code de mouvement de la direction (directions.json → code_M). */
  motion: CodeM;
  /** Champs de donnees.json propres au métier, recopiés tels quels (urgence, honoraires, conformite…). */
  extras: Record<string, unknown>;
}
