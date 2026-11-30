# RAPPORT QA · pizzeria-de-boninne-legacy (30/11/2026)

Source : QA-build.md (captures et audit de l'agent « captures »). Corrections de la phase 3, vérifiées par mesure ciblée (Playwright sur `dist/` servi, accueil à 1440, 375, reduced motion).

## Corrigé
- CLS accueil 0,173 desktop / 0,09 mobile : décalage du hero à l'échange de police (Google Fonts `display=swap`). Passé en `display=optional` : 0 décalage aux trois configurations. Pile display complétée de repli condensés (`Arial Narrow`, `Roboto Condensed`) pour limiter la taille du titre si la police n'est pas là à la première visite.
- Console 404 de l'accueil (favicon absent) : favicon SVG en data URI ajouté, plus aucune réponse HTTP >= 400.
- Balises og:type, og:title, og:description, twitter:card ajoutées.

## Faux positifs ou hors périmètre
- Contraste axe de la « 404 » (#6b787d sur #fbfaf8) : fond absent du site (sombre), page de repli du serveur de capture, pas notre 404.astro. Accueil : 0 violation.
- « Texte masqué en reduced motion : 2 » : aucun texte à opacité 0 mesuré sous reduced motion.
- Survol sans changement : logo du masthead (voulu). Lien d'évitement « non en premier » : `.skip` est le premier arrêt de tabulation (liste des stops).
- robots.txt, sitemap, canonical, og:image : sans objet pour une maquette noindex. 5 `.ttf` : servis par Google Fonts, hors de notre contrôle.
- Phrase d'horaires répétée 5 fois : données réelles, une ligne par jour.

## Placeholders
- `histoire` et `four` : photographies marquées `data-placeholder` (photos génériques, à remplacer par des photos du restaurant).
- Logo `05-logo.png` : fichier fourni, vérifier qu'il est la version définitive.
- Données illustratives : mention « Maquette KYW » en pied (kyw-footer).

## Contrôles
Build OK ; `noindex` et `kyw-signature` présents sur index.html et 404.html ; `pnpm index` fait.
