# ETAT · terrasses-du-prince-legacy · phase 2 (construction-2) terminée

## Fait (phase 2)
- Nav : popover sous 60rem (bouton icône, Échap, fermeture au clic sur un lien), rangée desktop inchangée, ordre DOM = ordre visuel, skip link conservé.
- Boutons : huit états (`:hover` sous `hover: hover`, `:active`, `:focus-visible`, `:disabled`), 44 à 52 px ; onglets 44 px.
- Formulaire de contact : labels visibles, placeholders de format, `autocomplete`/`inputmode`, `aria-describedby` + `aria-invalid`, validation au blur puis à l'input, message « Rien n’a été envoyé… », aide `min-height: 1lh`, états d'input trois canaux.
- Switcher : flèches, Home, End, panneaux `tabindex="0"`, premier panneau visible sans script.
- Mouvement : le hero se pose au chargement (transform, 1,4 s, seulement sous `no-preference`) ; aucun reveal (Solstice : calme). Horaires : jour courant marqué d'un filet vermilion et « (aujourd’hui) ».
- Responsive : cibles >= 44 px en tactile, aucun débordement à 375, 768, 1280 (5 pages) ; photo large corrigée.
- sloplint rendu hero (via `--url`) : 0 REFLEX, 1 FAIL 34 faux positif (base.css), 1 NOTE hors accueil. Auto-revue du hero `self` : ship. Comp : reproduction écrite dans comp.md.
- Build OK (`scripts/q.sh build`), noindex + mention + pied KYW + bouton menu sur les 6 pages (grep). Checklist DESIGN.md points 2, 6, 7, 17, 19 à 24, 29, 30, 48, 49, 56, 58, 63, 72 cochés.

## Reste (phase 3)
- RAPPORT.md, Sweep, revue finale ; captures complètes (agent captures) à lire avant de juger : la mise en page desktop au-delà du hero n'a pas été regardée en entier par moi.
- À vérifier à la capture : pied « mast » à 375, Schedule en deux colonnes à 375, page /la-carte/ à 768, texte de la page des fêtes (NOTE 58 : paragraphe de 13 mots).
- Hypothèses de la phase 1 toujours à confirmer par le client (horaires hors samedi midi, offres Job, millésime des menus de fête).

## Pièges
- `sloplint src` : FAIL 34 sur Base.astro = faux positif (la règle est dans base.css). Waiver : la raison doit partager un mot avec la page (waive 8 réécrit).
- Le lien « Réalisé par » du KywFooter fait 24 px de haut en tactile : composant intouchable.
- Serveur de dev du lot : port 4331, PID dans le scratchpad (`tdp-leg2-dev.pid`), arrêté en fin de phase.
