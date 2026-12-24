# Révision 2 · englebert-law · awwwards (revue passe 2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 ancres internes de Matières | corrigé | `anchors: true` retiré ; clic sur les liens « # » de la page intercepté en capture avant le routeur, puis `lenis.scrollTo` (ou `scrollIntoView` en mouvement réduit), focus sur la cible, `replaceState` (`src/engine/scroll.ts`) | 3/3 cibles à `top=0` à 1280×720, 1440×900, 1920×1080 et 390, en chargement direct, après navigation depuis l'accueil, au clavier (Entrée) et en mouvement réduit ; 0 erreur de page |
| F2-1 contradiction e-mail | corrigé | « La correspondance et les documents s’échangent par e-mail ; le cabinet ne tient aucun dossier papier. » (`src/pages/rendez-vous.astro`) | grep dans `dist/` |
| F2-2 espaces insécables | corrigé | U+00A0 avant `: ; ? ! »` et après `«` (`src/data/site.ts`, pages) ; `&nbsp;` après une expression Astro sur l'accueil | 0 espace simple dans les nœuds texte des HTML du `dist/` |
| F2-3 en-tête à 320 px | corrigé | règle sous 340 px (`src/styles/base.css`) | nom non rogné (débord 0) et `scrollWidth` = largeur à 320, 340, 360 sur les 7 pages ; capture 320 |

Les F3 ne sont pas traités (hors liste). Une ancre suivie ne crée pas d'entrée d'historique : « retour » ramène à la page précédente.
