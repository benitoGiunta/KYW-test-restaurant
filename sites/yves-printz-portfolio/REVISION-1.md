# Révision 1 · Yves Printz · portfolio (F0, F1, F2)

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | majoration d'urgence de 25 % et définition ; début de mission à réception de la provision (`data/site.ts`, `honoraires.astro`, `index.astro`) | grep `dist/` : les deux mentions sur l'accueil et `/honoraires/` |
| F1-1 | corrigé | seules les phrases pertinentes du paragraphe, mot pour mot ; sans phrase (pension, assurances, urbanisme, marchés publics, nomination) : « Dans la même matière : … » (`situations.ts`, `Panneau.astro`) | texte lu sur `/situations/assurances/` et `/situations/licenciement/` |
| F2-1 | corrigé | cran actif jamais masqué, rendu visible avant le focus (`Roue.astro`) | Flèche, End, Home, End : focus sur le cran attendu, avec et sans mouvement réduit |
| F2-2 | corrigé | « Je ne sais pas » en première option (`rendez-vous.astro`) | valeur par défaut mesurée |
| F2-3 | corrigé | prestations de `/matieres/` liées à leur situation ; « Voir toutes les situations » sous la roue | 24 liens `situations/` dans `dist/…/matieres/` |
| F2-4 | corrigé | lien vers le PDF des conditions générales (`site.ts`, `mentions.astro`) | grep `dist/…/mentions/` |
| F2-5 | corrigé | `https://avocats.be/deontologie` | curl : 200 |
| F2-6 | corrigé | à moins de 800 px, la marque défile et seule la navigation reste collée (`base.css`) | bas de l'en-tête après défilement : 60 px (117 avant), barre 67 px ; 390 et 360 px sans débordement |

Non traités : F3 (hors liste). `donnees.json` non modifié (l'urgence y figure déjà, clé `majoration_urgence`).
