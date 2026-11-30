# ETAT · loco-lunch · legacy · phase 3 sur 3 (QA faite, partielle)

## Fait (phase 1)
- Audit, deal/draw/scaffold (Halftone), `comp.md`, `DESIGN.md`, site Astro de 6 pages (accueil, Loco, La carte, Business lunch et event, Contact, 404), données du client seulement, 12 photos + 4 tuiles.

## Fait (phase 2)
- Nav masthead sticky (72 px, 64 sous 60rem), panneau Popover au téléphone (libellé Menu/Fermer, `aria-expanded`, Échap, fermeture au clic, bouton Réserver dans le panneau, repli sans Popover), états hover/active/focus des liens et boutons, `:disabled` conservé.
- Reveal unique : la bande L-O-C-O se pose tuile après tuile (accueil), sous `.js` et `prefers-reduced-motion: no-preference` seulement ; mesuré visible en reduce et sans JS.
- Rail de niveaux sur La carte (ancres sur les sections `#niveau-N`), jour courant des horaires marqué (fond, filet, `aria-current="date"`).
- Hero : titre du puits agrandi (72 px à 1280, 3 lignes) pour reproduire la masse de la comp c1 ; revue du hero en auto-notation `self` (pas d'outil Agent) ; stamp et réponses Masse/Intervalle/Entrée dans DESIGN.md § Phase 2.
- sloplint hero : 0 FAIL, 0 REFLEX ; `waive` 59 et 26b enfin acceptés (reformulés au format à trois champs). Build passe, 6 pages avec pied KYW et noindex.
- Mesures (375, 320, 1280, 5 routes) : aucun débordement horizontal, aucun bouton replié, boutons à 48 px, cibles tactiles 44 px.

## Reste (phase 3)
- Sweep sloplint complet (`src`, tier render sur les 5 routes), WARN 49 (étiquettes longues, nowrap posé en CSS : faux positif statique) et WARN 23 résolu (prix de l'Index passés en encre).
- Capture complète par l'agent « captures » puis lecture de son QA ; contraste mesuré, polices de repli à recapturer si besoin.
- RAPPORT.md, `pnpm index`, entrée de `$LOG` (`.hallmark/log.json`), leçons (mode figé : proposées dans `data/usage/test-3/lecons-proposees/loco-lunch.md`).

## Pièges
- Le menu du téléphone est un Popover : la barre de nav reste sous le fond ombré (voulu) ; le bouton Menu/Fermer reste actionnable.
- Astro dev affiche une barre d'outils sombre en bas des captures `--url` : ce n'est pas le site.
- Horaires : 11 h à 14 h (site client), le Petit Futé dit 14 h 30 : à confirmer. Aucune photo de plat fini.

## Fait (phase 3, QA)
- Titres de La carte corrigés (h2/h3), pied KYW en `#314044`, build passé, `pnpm index`, RAPPORT.md écrit.
## Reste
- Sweep sloplint `--render` complet, finish review, entrée `$LOG`, checklist 72 cases dans DESIGN.md (non faits).
- Faux positif axe 404 : page de repli du serveur de test ; recapturer `404.html` directement.
