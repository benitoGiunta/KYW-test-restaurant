// Choix d'images propres au gabarit (statut et netteté lus à l'œil et dans actifs.json) : à adapter par client.
// Couverture d'une réalisation : la vue la plus aboutie et nette.
export const COUVERTURES: Record<string, string> = {
  'annexe-bois-terrasse': 'photos/recadrages/annexe-05.webp',
  'annexe-brique-foncee': 'photos/annexe-04.webp',
  'maison-brique-baie-cintree': 'photos/neuf-01.webp',
  'batiment-en-pierre': 'photos/recadrages/transformation-03.webp',
  'abords-pierre-bleue': 'photos/exterieur-04.webp',
  'salle-de-bain-sous-toiture': 'photos/recadrages/sanitaire-08.webp',
  'garage-et-piscine': 'photos/recadrages/garage-piscine-08.webp',
  'terrasses-et-allees': 'photos/terrasse-03.webp',
  // Final 3 (F1) : la vue du palier ouvert sur la salle de bain, claire, au lieu de la fenêtre de toit presque noire.
  'combles-amenages': 'photos/renovation-01.webp',
};
// Photo d'un service : jamais une vue floue en grand format.
export const PHOTO_SERVICE: Record<string, string> = {
  'construction-neuve': 'photos/neuf-07.webp',
  renovation: 'photos/recadrages/transformation-02.webp',
  // Retours EG v3 (d08-10) : une même photo au plus une fois par page ; l'annexe bardée reste en trait plus bas.
  extensions: 'photos/annexe-03.webp',
  'toiture-facade': 'photos/recadrages/transformation-08.webp',
  interieur: 'photos/recadrages/sanitaire-04.webp',
  exterieur: 'photos/terrasse-02.webp',
};
// Révision 2 : vues sous-exposées des combles, servies éclaircies (filtre CSS, même fichier, même alt).
export const SOMBRES = ['photos/renovation-01.webp', 'photos/renovation-02.webp', 'photos/renovation-03.webp', 'photos/renovation-05.webp'];
// Six réalisations de cinq services sur l'accueil (l'annexe bardée de bois est déjà en ouverture).
export const VITRINE = ['maison-brique-baie-cintree', 'batiment-en-pierre', 'salle-de-bain-sous-toiture', 'terrasses-et-allees', 'annexe-brique-foncee', 'garage-et-piscine'];
