# Notes harnais — D1 (D + règles D1)

Étapes suivies : Refero (méthode + références embarquées, sans MCP) → DESIGN.md (spec Google, lint 0 erreur / 0 avertissement, export `css-vars` → `src/styles/tokens.css`) + web-typography (Archivo variable seule, axe `wdth`) → Modern Web Guidance (`scrollspy`, `navbar`, `optimize-image-priority`) → Emil Kowalski (`emil-design-eng` : appui 0,97, pas d'entrée animée) → règles D1 recopiées dans « Do's and Don'ts » avant le code → contrôle D1 en 2 tours.

Ce que les règles D1 ont réellement changé (par rapport à D seul) :
- Rythme : le site n'est pas « sombre par défaut » malgré le thème noir du lieu ; une seule couleur sombre, réservée au héros et à une bande (règle 17), ce qui oblige la lecture sur blanc froid.
- Le contrôle mesuré a attrapé 6 défauts invisibles au premier coup d'œil : photo héros réduite à 4 % (classe de `<Picture>`), débordement horizontal de la carte à 390, capitales sur 5 mots, H3 trop petit à 390, photos de carte sous-définies en DPR 3, marges de tête < 96 px.
- Contenu : numéros de commande retirés (règle 5), une seule occurrence des horaires détaillés (règle 7), accueil limité à 4 spécialités (règle 23).

Alertes :
- Playwright du dépôt attend chromium 1248, seul 1243 est installé : `controle.mjs` se replie sur `/opt/pw-browsers/chromium_headless_shell`.
- `naturalWidth` est corrigé de la densité quand `srcset` utilise des descripteurs `w` : il faut relire le fichier choisi (`currentSrc`) pour mesurer la règle 21.
- `page.evaluate` bloque avec `javaScriptEnabled: false` : la passe « sans JS » retire les `<script>` du HTML au lieu de couper JS.
- Pied KYW : sa note est en 12 px ; surchargée à 15 px dans `site.css` (règle 22), sans toucher `packages/`.
