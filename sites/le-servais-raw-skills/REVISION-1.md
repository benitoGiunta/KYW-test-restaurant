# Révision 1 · Le Servais raw-skills (revue REVUE-1.md)

Bilan : 13 corrigés (1 F0, 6 F1, 6 F2), 0 refusé, 0 impossible. F3 hors périmètre (révision ciblée F0 à F2).

| Finding | Décision | Changement (fichier) | Vérification |
|---|---|---|---|
| F0-1 | corrigé | « Mardi spaghetti », sans « menu enfants » ; mention portée sur le Spaghetti bolognaise (`data.js`, `index.astro`, `carte.astro`) | grep `dist/` : « menu enfants » absent |
| F1-1 | corrigé | h1 en `cqi`, insécable (`global.css`, règles de taille retirées de `motion.css`) | 360 à 1920 : une ligne par ligne de titre, 75 % du filet intérieur au plus |
| F1-2 | corrigé | vignette renommée « Petit-déjeuner du week-end » (`carte.astro`) | grep `dist/` |
| F1-3 | corrigé | plus de restriction week-end sur le pain perdu | idem |
| F1-4 | corrigé | « Les croquettes à la Houppe se font avec la bière namuroise » (`lieu.astro`) | grep `dist/` |
| F1-5 | corrigé | Brasserie ouverte par défaut ; ouverture au clic, au `hashchange` et au chargement avec ancre (`carte.astro`). Aucun repère actif n'est codé dans l'index : rien à recaler | Playwright 1440 et 390 : clic `#desserts` (deux fois) et URL `#enfants` ouvrent la rubrique |
| F1-6 | corrigé | trois vignettes empilées sous 768 px (`global.css`) | `.selection` : scrollWidth - clientWidth = 0 à 390 (axe non relancé) |
| F2-1 | corrigé | horaires cuisine et petit-déjeuner séparés (`index.astro`) | grep `dist/` |
| F2-2 | corrigé | arc « Namur · Depuis 2025 » (`index.astro`) | captures |
| F2-3 | corrigé | photo pleine largeur, actions sur fond crème (`global.css`) | captures 1440 et 1024 |
| F2-4 | corrigé | six surtitres retirés ; les arcs intérieurs sont posés autour de leur assiette au lieu de flotter (signature R1 conservée) | captures carte, lieu, venir |
| F2-5 | corrigé | formules en liste compacte sous 768 px, texte à 17 px au moins | bloc de 483 px à 390 (environ 1 400 avant) |
| F2-6 | corrigé | bandeau « La réservation se fait en ligne. » ; phrase d'horaires de Venir reformulée ; bande « Réserver une table » supprimée | grep `dist/` |

Reste hors site : `data/restaurants/le-servais/donnees.json` porte toujours l'erreur F0-1 (`menus` « (menu enfants) », description du Spaghet' bolo). Non modifié, car partagé avec les autres variantes ; à corriger à la source, puis retirer `corrections` de `data.js`.
