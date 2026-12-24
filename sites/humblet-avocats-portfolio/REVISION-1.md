# Révision 1 · Cabinet d'avocats Humblet · portfolio

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | H1 « Avocats à Saint-Servais (Namur) », matières en accroche, montant et cercle retirés ; lien « Honoraires et frais » (`pages/index.astro`). Title et description ne citaient pas le tarif. | `120 à 150` absent de l'accueil ; montant présent sur `honoraires/` et au § 3, avec sa phrase complète |
| F0-2 | corrigé | « Droit fiscal » retiré (`data/site.ts`) | grep « fiscal » sur les HTML de `dist/` : 0 |
| F1-1 | corrigé | Ordre § 1 (hero, photo, cabinet, avocats), § 2, § 3 (bloc complet), § 4 à § 7 (`pages/index.astro`) | ordre mesuré des `[data-folio]` : 1 à 7 à 390 et 1440 |
| F2-1 | corrigé | Une occurrence par page ; notes de marge recopiées supprimées (accueil, honoraires, rendez-vous) | grep : litige, médiation, méthode = 1 au plus sur accueil et honoraires |
| F2-2 | corrigé | Cinq phrases supprimées ou remplacées (accueil, matières, avocats, honoraires) | grep dans `dist/` : 0 |
| F2-3 | corrigé | `--t-s` et `--t-xs` à 1.0625rem (`styles/tokens.css`) | à 390, aucun texte < 16,9 px sur 10 pages (pied KYW partagé exclu, non modifié) |
| F2-4 | corrigé | Durées raccourcies (`motion/feuille.ts`) | clic « Honoraires » à rideau masqué : 902 ms, chargement compris (avant : environ 2,2 s) |
| F2-5 | corrigé | Folio d'en-tête masqué sous 360 px (`styles/base.css`) | `scrollWidth` = largeur après défilement à 320, 360, 390, 768, 1024, 1440 |
| F2-6 | corrigé | Photo d'équipe entière dans le hero, chargée en priorité | captures 390 et 1440 |

F3 : hors périmètre de cette passe. Build : 18 pages. Pas de QA complète.

Hypothèses : le § 1 ouvre désormais l'accueil (folio d'en-tête « § 1 ») ; la note de marge « L'approche du cabinet » du § 1, redondante, a aussi été retirée.
