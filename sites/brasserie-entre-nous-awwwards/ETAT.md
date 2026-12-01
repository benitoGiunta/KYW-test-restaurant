# ETAT : Brasserie Entre Nous (awwwards), fin de la phase 3 (construction-3, QA)

## Fait
- Phase 1 : concept « Entre nous », système, contenu, 5 pages statiques, favicon, og.png (voir DESIGN.md).
- Phase 2 :
  - Pilote `src/motion/pencher.ts` (« se pencher » : `--lean` sur le titre du hero, wdth d'Archivo + rapprochement de l'axe ; pointeur, défilement, intro, respiration) et `src/motion/idle.ts` ; pied où NOUS rejoint ENTRE au scroll.
  - Transition rideau à deux battants (« Entre » | « nous ») dans `src/motion/setup.ts`, markup `#curtain` de `Base.astro`.
  - Menu plein écran sous 720 px (`Header.astro`, `src/motion/menu.ts`) : `aria-expanded`, focus piégé, Échap, focus rendu.
  - Révélations `data-split` / `data-reveal` / `data-intro` sur les 4 pages (aucun lien dans un bloc révélé).
  - Survols sous `(hover: hover)` + `:focus-visible` + `:active` ; mur qui se resserre ; logo dont les mots se rapprochent ; lien KYW souligné au survol.
  - Repli `html:not(.motion)` ; favicon PNG 32 et apple-touch-icon 180 ; `.split-line` à marge haute pour les capitales accentuées.
  - Correctif : `.hero__mot:first-child` visait le span sr-only (ENTRE occupait toute la colonne) : `.hero__mot ~ .hero__mot`.
- Build OK. Contrôle Playwright maison (1440, 390, réduit) : 0 erreur console ou requête, scrollWidth 1440 / 390 sur 5 pages, repos 0,43 % de pixels en 1,2 s, réduit sans texte caché ni Lenis.
- DESIGN.md : § « Mouvement construit (phase 2) » et checklist 19 à 47.

## Reste (phase 3)
- Shoot complet et `report.json` : points 35, 36, 39, 44, 45 (contraste du rideau, focus), LCP (titre peint, pas d'intro dessus), `settledMs` non null.
- Hero mobile : un vide d'environ 180 px entre NOUS et l'accroche à 390x844 (min-height 100svh) ; à resserrer si la revue le relève.
- Vérifier visuellement une navigation complète (rideau fermé à mi-course : nom formé à la jonction) et le menu à 320 px.
- Le filet d'accent du pied garde sa largeur quand il est effacé (espace un peu large entre ENTRE et NOUS) : acceptable, à juger.

## Décisions
- Pas de loader, pas de GL, pas de suiveur de curseur, aucun épinglage.
- Menu mobile ajouté (contre la décision de phase 1) : exigé par le prompt de phase 2, et il donne « Appeler » en grand.
- Le survol du mur resserre le mot au lieu de l'élargir (verbe « se pencher »).

## Phase 3 (QA)
- Corrigé : label-content-name-mismatch du logo, cibles tactiles, hero mobile, survol du téléphone du bandeau. Détail et mesures dans RAPPORT.md.
- Reste : critique jury indépendant non fait (pas d'outil Agent) ; menu mobile à 320 px non revérifié par capture.
- Piège : sous /dist, le serveur QA sert une copie (.qa-root) à rafraîchir après chaque build.

## Publication (agent publication, 01/12/2026)
- Build de contrôle OK (exit 0), dist/brasserie-entre-nous/awwwards/ régénéré ; noindex et pied KYW présents.
- Gate : aucune F0/F1 restante dans la dernière revue (portfolio REVUE-2 A_CORRIGER 0 F0/0 F1 ; awwwards REVUE-1 A_CORRIGER 0 F0/0 F1 ; legacy REVUE-2 PUBLIABLE).
- Non fait : pas de publication (publier.sh réservé à la session de correction) ; pas de critique jury indépendante (awwwards).
- Piège : awwwards n a qu une revue (REVUE-1) ; F2 restants à traiter en correction.
