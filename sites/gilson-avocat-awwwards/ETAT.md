# État : gilson-avocat, variante awwwards (phase 3 sur 3 terminée)

## Fait
- Phase 1 : concept « La ligne directe », pages, contenu sourcé, police, favicon, OG (voir DESIGN.md).
- Phase 2 (24/12) :
  - Signature : cordons SVG du tableau des matières (`src/motion/standard.ts`), branchés à l'entrée de chaque rang, tendus par le pointeur, allumés au survol et au focus ; version téléphone en tronc vertical ; statique en mouvement réduit.
  - Transition « brancher » (cordon rouge + panneau en clip-path, 0,55 s par sens, `setup.ts`) ; pas de loader.
  - Reveals : titres de section `data-split="lines"`, principes `data-reveal="up"`, portraits du cabinet `clip`, sommaires en intro ; portraits de l'accueil enfichés à l'intro (`--b`).
  - Survols en trois rôles sous `(hover: hover)` + `:focus-visible` + `:active` ; transitions sur `--e-out` / `--e-inout` (tokens).
  - Ancres (leçon v2) : interception en capture dans `scroll.ts`, `anchors: true` retiré, `enter()` sans remise à zéro avec ancre ou retour (`astro.ts`, `index.ts`).
  - `favicon-32.png` et `apple-touch-icon.png` (sharp depuis `favicon.svg`), lien du pied KYW souligné au survol.
- Mesures (script Playwright, serveur 6171) : débordement nul à 320, 360, 390, 1024 sur les 6 pages ; 13 cordons sur 8 rangs tracés et sans chevauchement du texte à 1440, 1280, 390 et en réduit ; 0 texte caché ; ancre accueil vers `matieres/#droit-penal` et sommaire `#droit-fiscal` : cible à top 0 à 1280, 1440, 390 ; retour arrière : position 2000 restaurée ; 0 erreur console.
- Contrôle métier : aucune ALERTE ; lien du code et de l'aide juridique en 200 ; occurrences § 9 légitimes (« meilleurs délais » du cabinet, « revenu garanti » nom de prestation, « études spécialisées » diplôme).
- Build vert (`scripts/q.sh gilson-avocat-awwwards-build`).

- Phase 3 (24/12) : QA, corrections (insécables, survol de la marque, navigation à 320 px), RAPPORT.md, audit 0 FAIL, contrôle métier sans ALERTE, build vert.

## Reste
- `pnpm index` par la session mère ; relecture indépendante (jury avec critique neuf).
- Piège : sur les captures pleine page, le lien d'évitement apparaît au milieu (artefact).

## Décisions et points à vérifier (pour RAPPORT.md, jamais sur le site)
- Repos immobile (WCAG 2.2.2) : `idleMotion` attendu à false, décision écrite dans DESIGN.md.
- Aucun menu mobile : trois liens visibles, mesurés jusqu'à 320 px.
- Justine Nienhaus et Raphaëlle Coomans non présentées (dossier).
- Aucun montant (consultation 80 € TVAC ancienne), assureur ETHIAS non cité (documents anciens), aucun « spécialiste » (mention de l'annuaire pour France Lambinet non reprise).
- Guillaume Van de Laer : coordonnées de sa fiche (081/73.10.93, guillaume.vandelaer@avocat.be) ; page contact et annuaire divergent.
- Retirés des matières : « concordat judiciaire », « pratiques du commerce », « prépension », « droit familial ».
- Droit des biens : aucun avocat nommé, renvoi au numéro du cabinet. Rita D'Ortona : aucune matière.
- Barreau écrit « Namur-Dinant » d'après donnees.json (à confirmer par l'annuaire en revue).
