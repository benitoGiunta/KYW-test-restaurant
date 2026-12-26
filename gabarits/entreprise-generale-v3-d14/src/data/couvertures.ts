// Séparé de choix.ts pour que site.ts l'importe sans cycle.
/** Couverture de chaque réalisation : la vue nette la plus aboutie, jamais une photo déjà prise au premier écran. */
export const COUVERTURES: Record<string, string> = {
  'salle-de-bain-sous-toiture': `photos/recadrages/sanitaire-08.webp`,
  'annexe-brique-foncee': `photos/recadrages/annexe-02.webp`,
  'annexe-bois-terrasse': `photos/recadrages/annexe-05.webp`,
  'terrasses-et-allees': `photos/terrasse-03.webp`,
  'batiment-en-pierre': `photos/recadrages/transformation-03.webp`,
  'maison-brique-baie-cintree': `photos/neuf-01.webp`,
  'garage-et-piscine': `photos/recadrages/garage-piscine-08.webp`,
  'abords-pierre-bleue': `photos/exterieur-04.webp`,
  'combles-amenages': `photos/renovation-03.webp`,
};

/** Réalisation rangée sous un autre service que celui que ses photos citent le plus (combles : « Aménagement de grenier »). */
export const RECLASSE: Record<string, string> = { 'combles-amenages': 'interieur' };
/** Un service reclassé sort des listes de l'autre service (filtre, chantiers d'un service, liées). */
export const horsService = (slug: string, id: string) => !!RECLASSE[slug] && RECLASSE[slug] !== id;
/** Titre affiché quand celui des données promet ce que les photos ne montrent pas (aucun garage fini). */
export const TITRES: Record<string, string> = { 'garage-et-piscine': 'Piscine et gros œuvre du garage' };

