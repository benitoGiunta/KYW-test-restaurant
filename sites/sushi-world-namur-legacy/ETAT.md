# ETAT · Sushi World Namur · variante legacy · fin de la phase 3 (terminé) (17/12/2026)

## Fait (phase 1, voir DESIGN.md)
Audit, deal Sticker, comps, 4 routes, carte de 286 articles, build, pied KYW, noindex, mention.

## Fait (phase 2)
- Nav : bouton « Menu » / « Fermer » sous 60rem, popover natif (Échap, clic extérieur, animation 220 ms, fermeture 65 %), `aria-expanded` synchronisé, fonctionne sans script. Mesuré : pas de débordement à 1280, 375, 320 (le bouton Réserver reste dans la fenêtre).
- Pas de barre de réservation basse (décision : la nav collante porte déjà Réserver, F4).
- Jour courant dans les horaires (lime + « Aujourd'hui », script seulement, fuseau de Bruxelles).
- Un reveal : les tuiles du bento (translate + opacity, décalage 70 ms), visible sans script et en mouvement réduit (mesuré).
- États : hover sous `(hover: hover)`, `:active` sur boutons, chips, rangées ; primaire qui lève de 2 px et tourne d'un degré ; hover du contour sur bande encre corrigé (blanc sur blanc).
- Switcher de la carte : flèches, Home, End, tabindex itinérant, `#les-plateaux` ouvre le panneau et défile (mesuré).
- F15 résolu : un seul écart de colonnes (`--gap-columns`, 64 px, 16 px au téléphone). Valeurs oklch remontées dans `tokens.css`.
- Slot néon qui s'effondrait (16 x 13 px) corrigé (`width: min(100%, 360px)`). Tailles des slots mesurées à 1280 et 375.
- Hero review en auto-notation (`self`, pas d'outil Agent) : fix, 2 findings, 2 resolved ; comp reproduite (voir DESIGN.md § Phase 2).
- Sloplint `src` : 1 FAIL (le faux positif 34, `overflow-x: clip` est dans `base.css:2`), 0 WARN. Sloplint `--render --stage hero` : mêmes résultats. Build : passe.
- Formulaire : sans objet, la réservation est le lien Zenchef d'origine.

## Reste (phase 3)
- Captures complètes par l'agent « captures » (1280 x 800, 1920, 375), `sloplint --render` sans `--stage hero`, `--kept` contre `before.json`, Sweep dans DESIGN.md.
- Vérifier : part des photos (83), orphelin du bento à 1440 (F20), lignes de plateaux « 124,90 € » en Bowlby à 320, étiquette « Aujourd'hui » qui passe à la ligne à 320 (h = 76 px, voulu).
- Safe-area : non ajoutée à `--gutter` (rien n'est fixé aux bords).
- Données à vérifier (inchangées) : prix pour Namur, dimanche fermé, rid Zenchef 379530, licences des photos 03 et 01.

## Pièges
- `capture.mjs` écrase `screen-home-desktop.png` : un `--out` par comp (c1 recapturé dans `.hallmark/comps/c1shot/`).
- Le serveur de dev de cette session est arrêté ; `.hallmark/shots/` contient les 4 captures hero de cette passe.
- L'étiquette « Aujourd'hui » et le reveal dépendent du script : tout reste lisible sans.

## Phase 3 (fait)
Sweep 0 FAIL 0 REFLEX, 3 corrections (F59, 49b, 34), log écrit, RAPPORT.md, build et index passés. Reste : rien de bloquant ; données à vérifier listées dans RAPPORT.md § 5.
