# Révision 1 · Ko Lanta · portfolio

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | rien à faire | aucun bloquant dans la revue | build OK |
| F1-1 | corrige | `src/data/carte.json` : 52a `piments: 1`, 53a `piments: 2` | dist : bouton « Plats pimentés » = 11 ; « deux piments » sur 53a |
| F2-1 | corrige | `HeroPage.astro` (prop `voileHaut`), `emporter.astro`, `base.css` (`.hero__voile--haut`, dégradé bleu nuit .78 → .55 sur 160 px) | capture 390 px de /emporter/ : en-tête lisible |
| F2-2 | corrige | `site.ts` (histoire[1] réécrit : plats, riz, piments ; valeurs 1-2 remplacées), `index.astro` (chapeau d'une phrase) | `grep -c "frais et authentiques"` : 1 sur l'accueil (manifeste), 0 sur /histoire/ |
| F2-3 | corrige | `histoire.astro` : « La cuisine » = rouleaux + curry ; « Le lieu » = salle + enseigne recadrée (`object-position: 50% 92%`) | grep dist |
| F2-4 | corrige | `Plan.astro` : premier repère garde sa majuscule | dist : « Derrière le centre paramédical de Wépion ; en face… » |
| F2-5 | corrige (partiel) | `salle-baie-960.webp` 104 Ko → 71 Ko (préchargement déjà présent) | poids mesuré ; LCP non remesuré (passes lourdes hors périmètre) |
| F3-3 | corrige en passant | apostrophes droites de `carte.json` → `’` | 0 apostrophe droite restante |
| F3-1, 3-2, 3-4, 3-5, 3-6 | non traités (hors périmètre F0-F2) | | |

Hypothèse : `DESIGN.md` inchangé (aucune décision de design modifiée).
