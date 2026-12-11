# ETAT · Brasserie Le Bovesse · legacy · après construction-3 (QA)
## Fait (phase 1 + 2)
Phase 1 : audit, concept, Squeeze, comps, contenu, pages index, menu, contact, 404, photos.
Phase 2 : nav masthead sticky (menu Popover sous 60rem, lien « La carte » à la place de « Menu » pour ne pas doubler le bouton Menu, « Réserver » en contour), états des boutons, formulaire de contact validé (blur puis input, aucun faux envoi), jour courant des horaires, `:target` sur les rubriques, mobile 320 à 1920 sans débordement (mesuré Playwright), reduced motion, `color-scheme: dark`, safe-area. Hero review en auto-notation, trois questions de reproduction dans `comp.md`. Build passe, sloplint src + hero : 0 FAIL, 0 REFLEX ouvert. DESIGN.md § Phase 2 à jour.
## Reste (phase 3)
Captures complètes (agent captures) puis QA 375/1440/1920, revues, RAPPORT.md, Sweep du Picks, vérifier le pied KYW sur les 4 pages.
## Décisions et hypothèses
- Aucun reveal ni boucle : fiche Squeeze « state only », site d'origine statique. Le seul mouvement est la pression des contrôles, le survol et l'ouverture du menu mobile.
- Wordmark sur deux lignes sous 60rem (waive 49b) pour garder « Réserver » et « Menu » sur la barre de 60 px.
- Hero review : photo sous le pli au téléphone (la réservation passe d'abord) ; conteneur 1440 gardé à 1920.
- Pastille « Aujourd'hui » posée par script ; les jours fériés ne sont pas gérés (le dossier ne les donne pas).
- Horaires du site officiel (9 h à 23 h, minuit vendredi et samedi) toujours à confirmer ; à emporter : slot `.fill`.
- Photo de clôture (serveur) : personne reconnaissable, usage d'ambiance.
## Pièges
- Un slot `[data-slot]` dont l'image est en absolu tombe à 0 px si on lui met `justify-self: end` sans `width: 100%`.
- sloplint ne suit pas l'@import de page.css ; FAIL 34 sur Base.astro est un faux positif (clip posé en double).
- Serveur de dev arrêté ; captures de phase 2 dans `.hallmark/shots/bovesse-p2-*` (non commitées).

## Phase 3 (QA)
Fait : axe 0 violation (colophon en section), meta og/twitter, build + index passés, RAPPORT.md écrit. Reste : rien de bloquant ; survol des liens texte à juger à l'œil, fontes .ttf non converties.
