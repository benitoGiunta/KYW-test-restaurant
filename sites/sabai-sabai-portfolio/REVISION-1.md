# Révision 1 · Sabai Sabai (portfolio)

Aucun F0 dans la revue. Révision ciblée F1/F2 ; F3 non traités (hors périmètre).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `src/data/carte.json` : « oœ » devient « œ » (13 occurrences) | grep dist : 0 « oœ » |
| F1-2 | corrige | `pages/formules.astro` : phrase KioBox retirée ; `data/site.ts` `valeurs` ramené à « Allergènes (voir la carte de l'enseigne) », « Langues : FR, NL, EN ». Mention KioBox de /histoire/ gardée (formulée dans le dossier comme marque du groupe) | grep dist : KioBox seulement dans histoire |
| F2-1 | corrige | `styles/base.css` `.formule__prix` : `nowrap`, `clamp(2rem,4.2vw,4.5rem)` ; « dès 9,80 € » en espaces insécables (`site.ts`) | mesure serveur : 1 ligne (60/43/32 px) à 1440/1024/390, scrollWidth = largeur |
| F2-2 | corrige | `pages/histoire.astro` : section Presse retirée (sans intérêt client) ; source citée dans le texte de l'histoire | grep dist : « Ce qu'on en a écrit » absent |
| F2-3 | corrige | `pages/reservation.astro` : note de numéro central et doublon d'adresse retirés | grep dist : 0 « Numéro central » |
| F2-4 | corrige | colonne « Horaires » ; `horairesNote` vidé (rendu conditionnel sur l'accueil) ; options Midi/Soir supprimées avec le formulaire | grep dist : 0 « Cuisine ouverte » |
| F2-5 | corrige | formulaire retiré, boutons Réserver/Contact conservés | grep dist : 0 `<form` |
| F2-6 | corrige | `site.ts` histoire : « D'après La Libre… aurait ouvert… (à confirmer) » | texte source |
| F2-7 | corrige partiellement | `engine/loader.ts` `MAX` 2,6 s à 1,2 s (plafond du compteur). Le loader est masqué sous 768 px : le `loaderMs` mobile mesure le réseau, pas ce loader ; gain mobile non promis. Sortie du loader (0,75 s) inchangée | non remesuré (pas de QA complète) |

Hypothèse : section Presse retirée plutôt que reformulée ; `DESIGN.md` inchangé. Build OK. Site publiable : oui.
