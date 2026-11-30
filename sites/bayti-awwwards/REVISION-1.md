# Révision 1 · Bayti awwwards (ciblée F0, F1, F2)

| id | décision | changé (fichier) | vérification |
|---|---|---|---|
| F0 | rien | | revue : aucun |
| F1-1 | corrige | Cause : section titre plus courte que le déclencheur (62 % de l'écran) du ton suivant, donc `#fond` déjà passé au ton jour au chargement. `histoire.astro` + `site.css` : `.page-titre--haut` (min-height 80svh, titre en bas) | Playwright 1440 et 390 : `#fond` = rgb(22,66,64), h1 = rgb(240,232,214) au chargement ; capture lue, titre et nav lisibles ; fond rgb(227,233,225) après défilement |
| F1-2 | corrige | `Base.astro` : `#fil-voile` (persisté) ; `rue.ts` : voile tweené avec `#fond` ; `site.css` : bande fixe 2,6 rem sous le fil, masque dégradé, `body` padding-bas 2,75 rem | Voile = couleur du fond avant et après défilement (mesure) ; contraste du fil en mode différence non remesuré |
| F2-1 | corrige | `reveal.ts` : `aria: 'auto'` sur h1-h6, `'none'` sinon ; `Rue.astro` : `role="group"` | 0 `p`/`div` avec `aria-label` sans rôle sur les 5 pages (1 restant trouvé sur `.rue`, corrigé) ; axe non relancé |
| F2-2 | corrige | `site.css` : `.lien` inline-block min-height 24 px, `.pied .lien` padding 0,4 em | 0 lien `.lien` sous 24 px, 4 pages, 1440 et 390 ; `scrollWidth` = fenêtre |
| F2-3 | corrige | `404.astro` : « Chez Bayti, deux portes : le 6 et le 15. Choisissez la bonne. » | grep dist |
| F2-4 | corrige | `reservation.astro` : méta « en ligne ou par téléphone » | grep dist (plus de « e-mail » dans la méta) |
| F2-5 | corrige | `site.ts` (histoire), `histoire.astro` : retrait de « Le nom dit tout », « geste européen… sans la trahir », « on y partage… » ; méta Histoire reformulée (F3-4) | build |
| F2-6 | corrige | `Base.astro` : Restaurant n° 15 (18-21 h) + `department` Restaurant n° 6 (11-19 h) | 1 bloc JSON-LD présent par page |
| F2-7 | corrige | `Footer.astro` : ligne « Horaires : à confirmer » | build |
| F2-8 | partiel | `Photo.astro` : `quality={48}`. Plus gros servi : 339 Ko (avant 544), 3 variantes encore > 250 Ko (mezzes-pelouse, coffret, brochettes, largeurs 1200 et plus) | mesure sur les `srcset` de 4 pages |

Hypothèses : pas de nouvelle QA complète (consigne). Contraste du fil sur ton sauge, axe et LCP à remesurer à la revue 2. F3 non traités sauf F3-4.
