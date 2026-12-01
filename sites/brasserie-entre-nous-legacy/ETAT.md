# ETAT · brasserie-entre-nous · legacy · phase 3 QA (2026-12-01)

## Phase 3 (QA)
Fait : favicon, twitter:card, cibles 24 px, build et index OK, RAPPORT.md écrit. Reste : sloplint --render, finish review, entrée $LOG, cases DESIGN.md manquantes.


## Fait (phases 1 et 2)
- Phase 1 : AUDIT.md, DESIGN.md, comp.md (Ledge c1), deal Darkroom rouge, pages `/` et `404`.
- Phase 2 : nav mobile en Popover (Menu/Fermer, ferme au clic lien et au passage au bureau, repli sans Popover), CTA nav en contour (un seul primaire rempli par écran), jour courant des horaires (`.is-today`, `aria-current`, « (aujourd'hui) »), reveal unique (photos salle et comptoir, visible sans script et en mouvement réduit), formulaire (`data-endpoint=""`, `novalidate`, validation blur puis input, `aria-invalid` + `aria-describedby`, aide `min-height: 1lh`, message « Rien n'a été envoyé… », chemins chargement/succès/échec codés, repli `noscript`), boutons en huit états (hover sous `(hover: hover)`, `:active`, `:disabled`, `aria-busy`), onglets de carte en rail défilant avec Début/Fin, liens 44 px au pointeur grossier, safe-area dans la gouttière, hero mobile qui tient le bouton dans le pli, deux gouttières de colonnes (WARN F15 levé).
- Hero review `self` et reproduction de la comp : voir `comp.md`. DESIGN.md § Sur-utilisation 2, 6, 7, 17, 19 à 24, 29, 30, 48, 49, 56, 58, 63, 72 cochés.
- Build : `scripts/q.sh build pnpm build:site sites/brasserie-entre-nous-legacy` passe. sloplint src : 1 FAIL (34, faux positif prouvé par `scrollWidth` = largeur à 375, 768, 1440), 0 WARN.

## Mesures
375 : scrollWidth 375, boutons de nav 44 px, ancre `#horaires` à 88 px sous la nav, menu s'ouvre et se ferme. 768 et 1440 : pas de débordement. Mouvement réduit : opacity 1 sur les photos. JS coupé : opacity 1, 6 panneaux visibles. Clavier : skip link, marque, 5 ancres, Réserver, hero, onglet actif (roving), lien d'itinéraire.

## Reste (phase 3, agent captures puis revue)
- Shoot complet 375/1440/1920, axe, sweep, RAPPORT.md, vérification du `dist/` sur serveur statique.
- Non vérifié : la bascule d'animation de fermeture du Popover (`transition-behavior: allow-discrete`) sur Safari ancien ; rendu des polices Google par le proxy.

## Pièges
- Le serveur de dev (port 4377) a été arrêté en fin de phase. La barre ronde en bas des captures de dev est l'outil de dev Astro, pas la page.
- `sloplint src` : FAIL 34 sur Base.astro = faux positif (overflow-x: clip porté par `base.css`).
- Décisions de phase 1 inchangées (horaires du site d'origine, photos stand-in, slot `.fill` « prix à confirmer »).

## Publication (agent publication, 01/12/2026)
- Build de contrôle OK (exit 0), dist/brasserie-entre-nous/legacy/ régénéré ; noindex et pied KYW présents.
- Gate : aucune F0/F1 restante dans la dernière revue (portfolio REVUE-2 A_CORRIGER 0 F0/0 F1 ; awwwards REVUE-1 A_CORRIGER 0 F0/0 F1 ; legacy REVUE-2 PUBLIABLE).
- Non fait : pas de publication (publier.sh réservé à la session de correction) ; pas de critique jury indépendante (awwwards).
- Piège : awwwards n a qu une revue (REVUE-1) ; F2 restants à traiter en correction.
