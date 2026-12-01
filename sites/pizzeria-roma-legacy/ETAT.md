# ETAT · pizzeria-roma · variante legacy · construction-2 (01/12/2026)

## Fait (phase 1, voir DESIGN.md) 
Audit, deal Vellum, scaffold, 8 pages, 94 plats, build, noindex, pied KYW.

## Fait (phase 2)
- Nav : masthead sticky 92 px (76 px au téléphone), menu mobile en Popover (bouton Menu, `aria-expanded` synchronisé, Échap et clic sur un lien ferment), libellé « La carte » (route inchangée `menu/`), « Je réserve » toujours visible, téléphone masqué sous 75rem.
- Formulaire de contact : `data-endpoint=""`, `novalidate`, validation au blur puis à l'input, aide `min-height: 1lh` par champ, `aria-describedby` + `aria-invalid`, résumé « n champs sont à corriger » et focus sur le premier, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié… », placeholders = formats, `inputmode`, motif du téléphone (préfixe international) et de l'e-mail ; états repos, hover, focus (ring inset), erreur, disabled. Testé en navigateur (vide, e-mail faux, téléphone sans préfixe, valide).
- Carte : barre d'ancres sticky à `--z-sticky`, défilement horizontal au téléphone (au lieu de 4 rangées sticky), rubrique courante soulignée par IntersectionObserver (`aria-current="true"`), `scroll-margin-top` calculé ; hover supprimé sur les lignes (non interactives).
- Accueil, index « Sur place, à emporter, livré » : lien étiré, lavis au hover sur le conteneur, ring sur la ligne au focus.
- Hover sous `(hover: hover)`, `:active` sur tous les boutons, `:disabled`, cibles 44 à 52 px, `@media print` (carte imprimable : nav, boutons et bande de réservation masqués).
- Hero : REFLEX 44c corrigé (colonnes 7/5, centré verticalement, h1 à 15ch). sloplint hero : 0 FAIL, 0 REFLEX. Hero review faite par moi (`self`, pas d'outil sous-agent).
- Mesuré en navigateur sur 7 pages à 1280 et 375 : aucun débordement horizontal, aucune erreur console, cibles >= 44 px (hors pied KYW 24 px).
- Build OK (`scripts/q.sh pr-l2-build`), 8 pages avec noindex, mention et pied. Serveur de dev arrêté (PID 9939 et son enfant).

## Reste (phase 3)
- Captures et audit complets (agent captures), `sloplint --render` sur les autres étapes, jury.
- Mobile : le portrait du hero est sous le pli à 375x812 (texte et deux boutons d'abord) : à juger sur les captures.
- Sweep, `RAPPORT.md`, `pnpm index`, commit final, leçons.

## Pièges
- `pattern` HTML dans `.astro` : écrire `[+]` et `[.]`, pas `\+` (le backslash est perdu) ; en mode v des navigateurs un `-` non échappé dans une classe invalide le motif.
- Le `<nav popover>` doit être rendu en ligne au bureau : règle `:not(:popover-open) { display: block }` hors media query, inversée sous 60rem.
- WARN 49 de sloplint (libellé long sans nowrap) est un faux positif : la règle `.btn` est dans page.css.
- Mention client à vérifier (inchangé) : e-mail, avis, parking, pages d'évènements et de services en ligne.
