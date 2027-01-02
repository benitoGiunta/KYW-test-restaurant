# Révision 1 · Pizza Mania (Florennes), raw-skills

F0 à F2 : 12 corrigés, 2 refusés, 0 impossible. F3 hors périmètre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | commande par téléphone et « en direct » retirés ; h1, meta, carte « Téléphone » (`infos.astro`), chapeau (`carte.astro`), OG (`public/og/infos.jpg`) | grep `dist/` : 0 « par téléphone », 0 « en direct » ; OG relue |
| F1-1 | corrige | `ouvrirCible()` : chargement, hashchange, reclic (`mouvement.js`) ; `scroll-padding-top` de la carte | boissons et pasta ouverts à 320, 390, 1024, 1440, titre sous l'index |
| F1-2 | corrige | toque de scène en teinte claire de 901 à 1699 px (`global.css`) | captures 1440 et 1024 : titre lisible |
| F1-3 | corrige | grille 5 × 2 et index sur deux lignes dès 901 px ; rail conservé en mobile | débordement des rails 0 à 1024, 1280, 1440, 1920 |
| F1-4 | corrige | plan inventé remplacé par la toque ; adresse et « Ouvrir le plan » conservés (`infos.astro`, `DESIGN.md`) | capture de la section ; grep : 0 `class="plan"` |
| F1-5 | refuse | `agents/variante-raw-skills/commun.md` : « Photos : celles du dossier, et seulement celles-là » (seul le logo) ; R7 autorise la stratégie typographique, consignée dans DESIGN.md | à arbitrer par Benito si la règle doit changer |
| F2-1 | corrige | h1, chapeau et texte recentrés sur des faits, liste chiffrée retirée, Mini Mania ajouté (`maison.astro`) | capture |
| F2-2 | corrige | « avis Takeaway » (`index.astro`) | grep : 0 « client Takeaway » |
| F2-3 | corrige | nom, garniture (1,35 rem), prix sur toute la largeur ; toque suiveuse 6,5 rem (`global.css`) | capture à 1440 ; survol non recapturé |
| F2-4 | corrige | `œ` normalisé en `oe` (`mouvement.js`) | « oeuf » : 5 plats trouvés |
| F2-5 | corrige | interligne des h1 infos et 404 | captures |
| F2-6 | corrige | signature visible en mobile à la place de la petite toque | 320 à 390 px : débordement 0, en-tête 55 px |
| F2-7 | refuse | R14 : un champ contradictoire n'est jamais affirmé et « à confirmer » ne doit pas être visible (site 7 j/7, Facebook lundi-samedi). La phrase « en direct » est remplacée par une invitation à appeler | `verifier-livraison.mjs` OK |
| F2-8 | corrige | meta de /carte/ commence par « 40 pizzas » | source `carte.astro` |

Build `pnpm build:site` OK, `verifier-livraison.mjs` OK, largeurs 320 à 1920 sans débordement horizontal.
