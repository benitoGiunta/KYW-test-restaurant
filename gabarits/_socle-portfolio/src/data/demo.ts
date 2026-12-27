// Données neutres du socle : elles ne prouvent que la plomberie. Entreprise fictive, aucun chiffre présenté comme
// un fait. Plusieurs champs sont volontairement null (avis, note, forfaits, certifications, aides, zone.siege)
// pour prouver que les composants disparaissent. Remplacées par charger() dès que src/data/client/donnees.json existe.
import type { Site } from './types';

export const demo: Site = {
  entreprise: {
    nom: 'Atelier Socle',
    schemaType: 'GeneralContractor',
    metier: 'rénovation',
    forme: null,
    bce: null,
    tva: null,
    fondee: null,
    slogan: "Rénover une maison, pièce par pièce, avec un seul interlocuteur.",
    presentation: "Une équipe d'artisans qui suit le chantier de la visite à la réception: un seul numéro, un seul devis, des étapes annoncées.",
    adresse: { rue: null, cp: '5000', commune: 'Namur' },
    telephone: '081 00 00 00',
    email: 'bonjour@atelier-socle.example',
    whatsapp: null,
    responsable: null,
    reseaux: null,
    prix: null,
  },
  zone: { communes: ['Namur', 'Jambes', 'Bouge', 'Wépion'], rayon_km: null, siege: null, note: null },
  horaires: {
    semaine: { 1: [{ ouvre: '08:00', ferme: '12:00' }, { ouvre: '13:00', ferme: '17:30' }], 2: [{ ouvre: '08:00', ferme: '12:00' }, { ouvre: '13:00', ferme: '17:30' }],
      3: [{ ouvre: '08:00', ferme: '12:00' }, { ouvre: '13:00', ferme: '17:30' }], 4: [{ ouvre: '08:00', ferme: '12:00' }, { ouvre: '13:00', ferme: '17:30' }],
      5: [{ ouvre: '08:00', ferme: '12:00' }] },
    lignes: null,
    exceptions: null,
    fermeJoursFeries: true,
    mention: 'Visites sur rendez-vous en dehors de ces heures.',
  },
  services: [
    { id: 'renovation', nom: 'Rénovation intérieure', court: 'Rénovation', resume: "Cuisine, salle de bains, sols et murs: l'ordre des travaux est fixé avant le premier coup de marteau.", inclus: ['Démolition et évacuation', 'Maçonnerie légère', 'Finitions'], segment: null, photo: 'photos/atelier.webp', prix: null, delai: null,
      etapes: [
        { titre: 'Relevé des pièces', texte: 'Murs, sols et réseaux à reprendre sont notés pièce par pièce.', duree: null },
        { titre: 'Démolition et évacuation', texte: "Les pièces sont vidées et protégées avant toute reprise.", duree: null },
        { titre: 'Finitions', texte: 'Sols, murs et menuiseries sont posés dans cet ordre.', duree: null },
      ] },
    { id: 'extension', nom: 'Extension', court: 'Extension', resume: "Un volume en plus, raccordé proprement à l'existant.", inclus: ['Fondations', 'Gros œuvre', 'Raccords de toiture'], segment: null, photo: 'photos/facade.webp', prix: null, delai: null, etapes: null },
    { id: 'isolation', nom: 'Isolation', court: 'Isolation', resume: 'Toiture, murs et sols, dans le bon ordre pour éviter de refaire deux fois.', inclus: null, segment: null, photo: null, prix: null, delai: null, etapes: null },
  ],
  realisations: [
    { slug: 'maison-de-ville', titre: 'Maison de ville rénovée', commune: null, annee: null, type: 'rénovation', texte: "Redistribution du rez-de-chaussée et ouverture vers le jardin.", photos: ['photos/facade.webp'], caracteristiques: null, illustratif: true, service: 'extension' },
    { slug: 'atelier-sous-toiture', titre: 'Atelier sous toiture', commune: null, annee: null, type: 'isolation', texte: 'Combles isolés et aménagés en pièce de travail.', photos: ['photos/atelier.webp'], caracteristiques: null, illustratif: true, service: 'renovation' },
  ],
  equipe: [
    { nom: 'Camille Socle', role: 'gère les chantiers', detail: null, photo: 'photos/portrait.webp', email: null },
    { nom: 'Sacha Socle', role: 'prépare les devis', detail: null, photo: null, email: null },
  ],
  avis: null,
  note: null,
  faq: [
    { q: 'Le devis est-il gratuit ?', r: "Oui. Il suit une visite sur place et détaille chaque poste." },
    { q: "Qui est présent sur le chantier ?", r: "Un responsable unique, joignable par téléphone, du premier jour à la réception." },
  ],
  forfaits: null,
  certifications: null,
  methode: [
    { titre: 'Visite', texte: 'On regarde la maison et on écoute le projet.', duree: null },
    { titre: 'Devis détaillé', texte: 'Poste par poste, avec le taux de TVA applicable.', duree: null },
    { titre: 'Chantier', texte: 'Un planning annoncé et tenu, un point chaque semaine.', duree: null },
  ],
  engagements: null,
  aides: null,
  parcours: [
    {
      code: 'V2', essentiel: true, libelle_court: 'Demander un devis',
      formulaire: [
        { nom: 'nom', libelle: 'Nom', type: 'texte', obligatoire: true, autocomplete: 'name' },
        { nom: 'telephone', libelle: 'Téléphone', type: 'tel', obligatoire: true, autocomplete: 'tel' },
        { nom: 'email', libelle: 'E-mail', type: 'email', obligatoire: true, autocomplete: 'email' },
        { nom: 'commune', libelle: 'Commune du chantier', type: 'commune', obligatoire: true, autocomplete: 'address-level2' },
        { nom: 'type_travaux', libelle: 'Type de travaux', type: 'select', obligatoire: true, options: ['Rénovation intérieure', 'Extension', 'Isolation', 'Autre'] },
        { nom: 'echeance', libelle: 'Échéance souhaitée', type: 'radio', obligatoire: false, options: ['Dans les 3 mois', 'Dans 3 à 6 mois', 'Plus tard'] },
        { nom: 'date', libelle: 'Date de visite souhaitée', type: 'date', obligatoire: false, aide: 'Les jours de fermeture sont refusés.' },
        { nom: 'message', libelle: 'Votre projet en quelques lignes', type: 'message', obligatoire: true },
      ],
    },
    { code: 'V3', essentiel: true, libelle_court: 'Appeler', formulaire: null },
  ],
  actifs: {
    'photos/facade.webp': { fichier: 'photos/facade.webp', sujet: 'Façade de maison après rénovation', chantier: 'maison-de-ville', services: ['extension'], phase: 'fini', cadre: 'ok', largeur_source: 2000, largeur_max: 1600, visage: false, droits: null, hauteur_source: null, nettete: null },
    'photos/atelier.webp': { fichier: 'photos/atelier.webp', sujet: 'Pièce sous toiture aménagée', chantier: 'atelier-sous-toiture', services: ['renovation'], phase: 'fini', cadre: 'ok', largeur_source: 1600, largeur_max: null, visage: false, droits: null, hauteur_source: null, nettete: null },
    'photos/portrait.webp': { fichier: 'photos/portrait.webp', sujet: 'Portrait de Camille Socle', chantier: null, services: null, phase: null, cadre: 'ok', largeur_source: 900, largeur_max: null, visage: true, droits: null, hauteur_source: null, nettete: null },
  },
  motion: 'M1',
  extras: {},
};
