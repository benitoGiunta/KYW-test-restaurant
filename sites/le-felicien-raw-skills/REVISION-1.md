# Révision 1 · Le Félicien raw-skills (revue passe 1)

Mesures : Playwright sur `dist/` après build (390 DPR 3 tactile, 1440), sans QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `overflow: clip` sur `.bandeau-photo` (index.astro) ; colonnes de la carte en `minmax(0,1fr)` (carte.astro, débordement 1024 apparu en ouvrant les plats) | sans défiler, 11 largeurs de 320 à 1920, 4 pages : 0 débordement |
| F1-2 | corrigé, reste un plafond de source | recadrages dédiés + `<picture media>` (index, maison, carte) ; jambonneau en large sur bureau | à 390 DPR 3 : salle x1,71 (était x2,73, source haute de 1300 px), panorama x1,23, jambonneau x1,13 ; à 1440 DPR 1 : 1,13 au plus |
| F1-3 | corrigé | voile renforcé, plus dense sous 640 px (index.astro) | contraste médian h1 : 7,5 à 10,9 (390), 8,1 à 10,2 (1440) ; 5e centile le plus bas 3,5 (surtitre 1440) |
| F1-4 | corrigé | fond du `span` et remontée de la photo retirés (maison.astro) | capture 390 et 1440 |
| F2-1 | corrigé | compteurs retirés ; annonce du filtre « n rubriques affichées » | captures |
| F2-2 | corrigé | entrées et plats ouverts (6 rubriques) | `details[open]` = 6 |
| F2-3 | corrigé | lien « Voir les plats de la semaine » vers la page du client | HTTP 200 |
| F2-4 | corrigé | prix long sur sa ligne à toutes les largeurs | capture |
| F2-5 | corrigé | « avec frites » | capture |
| F2-6 | corrigé | dessin seul recadré (`04-dessin-salle.jpg`) | capture |
| F2-7 | corrigé | h1 « Horaires, accès et réservation », adresse d'ouverture et couverture retirées | une adresse hors pied |
| F2-8 | corrigé | faux plan supprimé | grep `plan__` = 0 |
| F2-9 | corrigé | panorama sur maison seul, photo 11 à l'accueil, tartare à l'accueil seul, croquis retiré d'infos | captures |
| F2-10 | corrigé | surtitres de section retirés | 1 par page ; 2 sur infos (« Par téléphone » est le titre visible) |

F3 non traités (hors périmètre de cette passe).

Hypothèses : la photo 11 (table des fêtes, site client) reste montrable après les fêtes 2026 ; le lien des suggestions pointe vers la version web, qui diffère parfois du PDF du client (noté au dossier).
