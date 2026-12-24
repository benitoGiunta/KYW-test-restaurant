# Révision 1 · Arcis Avocats portfolio

13 findings corrigés (F0-1, F1-1 à F1-4, F2-1 à F2-8), 0 refusé, 0 impossible. F3 hors périmètre de cette passe.
Preuves : build OK, contrôle métier sans ALERTE (3 lignes §9 justifiées, voir REVUE-1), mesures Playwright, 0 erreur console, captures dans `.shots-arcis-avocats-portfolio-rev/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | `noscript` : nom, `tel:` et `mailto:` de chaque avocate, une ligne chacune (rendez-vous.astro) | JS coupé : 2 `tel:`, 2 `mailto:` |
| F1-1 | corrige | pavés en vol en z-index 1, tuiles posées en 2 (base.css) | 1440 et 1366, à 25/50/75 % : 0 point de tuile posée recouvert |
| F1-2 | corrige | accroche et liste avec fond, au-dessus des pavés qui chutent (base.css) | capture 390, défilement 211 px : h1 lisible |
| F1-3 | corrige | accueil : 4 publications (p-1, p-17, p-25, p-26) et tuile « Publications » (index.astro) | 4 publications, 12 matières ; page mobile 6243 → 4163 px |
| F1-4 | corrige | `scroll-padding-bottom: 5rem` sous 900 px | 60 Tab sur 7 pages à 390 : aucun lien sous la barre |
| F2-1 | corrige | « … » aux titres coupés (site.ts) ; l'accueil ne montre que des titres entiers d'une autrice seule | build |
| F2-2 | corrige | sous 1100 px, pavés sans texte sur une rangée (base.css) | 900, 1024, 1099 : 5 lettres au même `top` |
| F2-3 | corrige | lettres retirées de la liste ; seules les matières avec avocate nommée (noms.ts, Memo.astro) | 5 matières listées, capture 390 |
| F2-4 | corrige | initiale en pavés retirée sous 600 px | capture 390 Avocates |
| F2-5 | corrige | ordre portrait, texte, photo de travail ; grille conservée au bureau (avocates.astro, base.css) | hauts à 390 : 361, 751, 2037 ; capture 1440 |
| F2-6 | corrige | phrase coupée en deux (site.ts) | build |
| F2-7 | corrige | liens seuls sur leur ligne à 44 px (base.css) | 0 lien ou bouton < 44 px à 390 sur 7 pages (hors pied) |
| F2-8 | corrige | `duo-800.webp`, `srcset`, `fetchpriority="high"` (Duo, Photo) | LCP 390 DPR 2, CPU x4, 4G lente : 2,65 s → 1,0 s (2 passes) |

Image OG (logo et duo) inchangée : le texte du premier écran n'a pas changé.
Publiable : oui, sous réserve de la revue suivante.
