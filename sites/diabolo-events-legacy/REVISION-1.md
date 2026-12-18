# REVISION-1 — diabolo-events legacy (18/12/2026)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 CLS | corrigé | Polices auto-hébergées en woff2 latin (`public/fonts/barlow-400, -500, barlow-condensed-800`), `@font-face` générés dans `Base.astro` (`font-display: swap`), préchargement de la police des titres et du corps, polices de repli ajustées (`size-adjust` 68,3 % et 96,4 %, `ascent/descent-override`) déclarées dans `tokens.css` ; Google Fonts retiré | CLS mesuré (PerformanceObserver) : mobile 390 px home, entreprises, 404 = 0 ; desktop 1440 = 0,00004 ; test d'effort avec woff2 retardés de 1,5 s : 0 (mobile), 0,00004 (desktop). Avant : 0,331 / 0,161 |
| F2-1 JSON-LD | corrigé | Bloc `Restaurant` dans `Base.astro` (nom, adresse, téléphone, e-mail, cuisine, `openingHoursSpecification` jeu à dim dès 18:00, validFrom 2026-11-19, validThrough 2027-02-07), alimenté par `site.ts` | `JSON.parse` du script sur la page : type Restaurant ; présent sur les 3 pages (base commune) |
| F2-2 pied | corrigé | `.pied__col--contact` (5/8) et `.pied__col--adresse` (8/11) dans `page.css`, classes dans `Pied.astro`, règle mobile mise à jour | Mesure : à 1440 Contact x=512 et Adresse x=848 sur la même rangée (y identique) ; à 1024 x=373 et 605, même rangée |
| F2-3 numéros et grilles | corrigé | Critères sans numéros, en deux largeurs (titre / texte) ; compteur « Q1-Q3 » des Qualifs retiré (`page.css`, `Reglement.astro`, `site.ts`) ; formules en podium (P2 à gauche, Pole position au centre surélevé et teinté, P3 à droite) au-dessus de 60 rem, ordre DOM inchangé ; numérotation des étapes d'inscription conservée (ordre réel) | Capture #formules (podium lisible), 0 `.fig` dans `.criteres` |
| F3-2 | corrigé en passant | `Typographie&nbsp;: Barlow` ; colophon `site.ts` aligné sur Barlow | grep |
| F3-5 | corrigé (via F1-1) | woff2 auto-hébergés, plus de .ttf | build |
| F3-1, F3-3, F3-4, F3-6 | non traités | hors liste ciblée (F0/F1/F2), laissés à la revue suivante | |

Vérifications : build OK, sloplint 0 FAIL (3 WARN préexistants). Hypothèse : le repli `local()` couvre Arial, Liberation Sans et Arimo ; sans eux (Android) le repli sort en police par défaut, avec un léger décalage possible tant que le woff2 préchargé n'est pas arrivé.
DESIGN.md : inchangé (typographie identique, seule la livraison change).
